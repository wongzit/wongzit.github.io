/**
 * Pure CSV row builders. These return cells, not encoded CSV: the caller owns
 * quoting, spreadsheet-formula escaping, download names, and UTF-8 encoding.
 *
 * Curve data must come from generateWavelengthSpectrum at the declared spacing.
 * Stick data use explicitly preserved raw coefficients, never plotted heights.
 */
import { energyToX } from './spectrum.js?v=f35a7625b86c';

const finite = (value) => typeof value === 'number' && Number.isFinite(value);
const numberCell = (value) => finite(value) ? value : null;

function metadata(spectrum) {
  if (!spectrum || typeof spectrum !== 'object' || Array.isArray(spectrum)) {
    throw new TypeError('An evaluated spectrum is required for export.');
  }
  const settings = spectrum.metadata ?? {};
  const family = settings.family ?? 'absorption';
  if (family !== 'absorption' && family !== 'emission') {
    throw new RangeError('Spectrum family must be absorption or emission.');
  }
  return { settings, family, units: spectrum.units ?? settings.units ?? {} };
}

function wavelength(energyEv) {
  return finite(energyEv) && energyEv > 0 ? energyToX(energyEv, 'nm') : null;
}

function wavelengthStep(settings) {
  const step = settings.wavelengthStepNm === undefined ? 0.5 : settings.wavelengthStepNm;
  if (!finite(step) || step <= 0) {
    throw new RangeError('Curve CSV requires a finite positive wavelength step in nm.');
  }
  return step;
}

function gridTolerance(a, b, step) {
  // Retain the legacy rounding allowance at 0.5 nm, scaling it down for finer
  // grids. Coordinate arithmetic can add a few ulps; never let that allowance
  // conceal a duplicate, skipped sample, or a substantial fraction of a step.
  return Math.min(step / 4, Math.max(Math.min(1e-7, step * 2e-7),
    16 * Number.EPSILON * Math.max(Math.abs(a), Math.abs(b))));
}

const sameInterval = (a, b) => Math.abs(a - b) <= 16 * Number.EPSILON * Math.max(a, b);

function verifySelectedInterval(spectrum, selected) {
  // An explicitly selected interval must be acknowledged by the evaluator.
  // Do not apply the legacy metadata default here: an older cached evaluator
  // could ignore the requested interval and otherwise export its 0.5 nm grid.
  const declared = metadata(spectrum).settings.wavelengthStepNm;
  if (!finite(declared) || declared <= 0 || !sameInterval(declared, selected)) {
    const reported = finite(declared) && declared > 0
      ? `reports ${declared} nm` : 'does not report a valid wavelength interval';
    throw new RangeError(`Cannot export at the selected ${selected} nm interval: the generated spectrum ${reported}. Reload the page and try again.`);
  }
}

/**
 * Build exactly two columns: wavelength and the selected curve intensity.
 * Curve data are already evaluated/normalized on the declared wavelength grid;
 * these helpers preserve those ordinates without recomputing their scale.
 * Null/nonfinite intensities remain null (blank CSV cells), preserving real zero.
 * @param {object} spectrum Output of generateWavelengthSpectrum.
 * @param {'uv'|'ecd'} [series='uv'] UV/FL or ECD/CPL channel.
 */
export function buildCurveRows(spectrum, series = 'uv') {
  const { settings, family, units } = metadata(spectrum);
  if (series !== 'uv' && series !== 'ecd') {
    throw new RangeError('Curve series must be uv or ecd.');
  }
  if (!Array.isArray(spectrum.points)) throw new TypeError('Spectrum points must be an array.');
  if ((settings.axis ?? units.x) !== 'nm') {
    throw new RangeError('Curve CSV requires a wavelength spectrum sampled in nm.');
  }
  const step = wavelengthStep(settings);
  let previous = null;
  for (const point of spectrum.points) {
    if (!finite(point?.x) || point.x <= 0) throw new RangeError('Curve wavelengths must be positive finite numbers.');
    if (previous !== null && (point.x <= previous
      || Math.abs((point.x - previous) - step) > gridTolerance(point.x, previous, step))) {
      throw new RangeError(`Curve CSV requires consecutive ${step} nm wavelength samples.`);
    }
    previous = point.x;
  }
  const field = family === 'emission'
    ? (series === 'uv' ? 'FL_relative_intensity' : 'CPL_relative_intensity')
    : (series === 'uv' ? 'epsilon' : 'delta_epsilon');
  return [
    ['wavelength_nm', field],
    ...spectrum.points.map((point) => [point.x, numberCell(point[series])]),
  ];
}

/**
 * Build one CSV table for the currently visible source/channel curves.
 * Input spectra are already evaluated/normalized on a common wavelength grid.
 * Columns follow source order, then channels order. Multiple sources prefix
 * existing field names with "label: "; a single source (including Sum) keeps
 * buildCurveRows's original field names. Caller supplies disambiguated labels.
 * Empty sources remain blank on the other sources' grid; real zero is retained.
 * Nonempty grids must agree, with only the existing grid's rounding tolerance.
 * Only one temporary two-column table is retained while assembling the result.
 * @param {Array<{label?:string,spectrum:object}>} series Visible source curves.
 * @param {Array<'uv'|'ecd'>} channels Visible channels in desired column order.
 * @param {number} [selectedWavelengthStepNm] When supplied, every source must
 * explicitly confirm this interval in metadata, including empty sources.
 */
export function buildCurrentCurveRows(series, channels, selectedWavelengthStepNm) {
  if (!Array.isArray(series)) throw new TypeError('Current curve series must be an array.');
  if (!Array.isArray(channels)) throw new TypeError('Visible curve channels must be an array.');
  if (!channels.length || channels.some((channel) => channel !== 'uv' && channel !== 'ecd')) {
    throw new RangeError('Visible curve channels must contain uv and/or ecd.');
  }
  if (new Set(channels).size !== channels.length) throw new RangeError('Visible curve channels must be unique.');
  if (selectedWavelengthStepNm !== undefined
    && (!finite(selectedWavelengthStepNm) || selectedWavelengthStepNm <= 0)) {
    throw new RangeError('Select a finite wavelength interval greater than zero before exporting CSV.');
  }
  for (const entry of series) {
    if (!entry || typeof entry !== 'object' || !entry.spectrum || typeof entry.spectrum !== 'object') {
      throw new TypeError('Each current curve source must contain an evaluated spectrum.');
    }
    if (selectedWavelengthStepNm !== undefined) verifySelectedInterval(entry.spectrum, selectedWavelengthStepNm);
  }
  const referenceSpectrum = series.find((entry) => Array.isArray(entry.spectrum.points) && entry.spectrum.points.length)?.spectrum;
  const reference = referenceSpectrum?.points ?? [];
  const referenceStep = referenceSpectrum ? wavelengthStep(metadata(referenceSpectrum).settings) : null;
  const rows = [['wavelength_nm'], ...reference.map((point) => [point?.x])];
  const multiple = series.length > 1;
  series.forEach((entry, sourceIndex) => {
    const suppliedLabel = String(entry.label ?? '');
    const label = suppliedLabel.trim() ? suppliedLabel : `Curve ${sourceIndex + 1}`;
    for (const channel of channels) {
      const curveRows = buildCurveRows(entry.spectrum, channel);
      const empty = curveRows.length === 1;
      const step = wavelengthStep(metadata(entry.spectrum).settings);
      if (!empty && (!sameInterval(step, referenceStep)
        || curveRows.length !== rows.length
        || curveRows.some((row, index) => index > 0
          && Math.abs(row[0] - rows[index][0]) > gridTolerance(row[0], rows[index][0], step)))) {
        throw new RangeError('Current curve CSV requires all nonempty sources to use the same wavelength grid.');
      }
      rows[0].push(multiple ? `${label}: ${curveRows[0][1]}` : curveRows[0][1]);
      for (let index = 1; index < rows.length; index += 1) rows[index].push(empty ? null : curveRows[index][1]);
    }
  });
  return rows;
}

/**
 * Build exactly two columns: shifted wavelength and the original printed f.
 * Linewidth, line shape, plotted height, and normalization never affect f.
 * Emission exports include only Gaussian state number 1, with no substitute.
 */
export function buildStickRows(spectrum) {
  const { family } = metadata(spectrum);
  if (!Array.isArray(spectrum.sticks)) throw new TypeError('Spectrum sticks must be an array.');
  const sticks = family === 'emission'
    ? spectrum.sticks.filter((stick) => Number(stick?.stateNumber) === 1)
    : spectrum.sticks;
  return [['wavelength_nm', 'oscillator_strength_f'], ...sticks.map((stick) => [
    wavelength(stick?.energyEv), numberCell(stick?.rawOscillatorStrength),
  ])];
}
