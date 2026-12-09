/* ==========================================================================
   publications.js — YOUR PUBLICATION LIST. This is the only file you edit to
   add or change publications. It feeds publications.html, reviews.html and
   covers.html (the "type" field decides which page each entry shows on).

   It is plain data: keep the  window.PUBLICATIONS = [   line at the top and the
   ];  at the very bottom, and edit the list of { ... } objects in between.
   See GUIDE.md for the full field reference.
   ========================================================================== */

window.PUBLICATIONS = [
  {
    "type": "cover",
    "year": 2023,
    "title": "Energetically More Stable Singlet Cyclopentane-1,3-diyl Diradical with π-Single Bonding Character than the Corresponding σ-Single Bonded Compound",
    "caption": "<i>J. Am. Chem. Soc.</i>, <b>2023</b>, <i>145</i>, 27089–27094.",
    "image": "assets/img/covers/jacs-2023.png"
  },
  {
    "type": "cover",
    "year": 2021,
    "title": "SOMO–HOMO Conversion in Triplet Carbenes",
    "caption": "<i>Org. Lett.</i>, <b>2021</b>, <i>23</i>, 4955–4959.",
    "image": "assets/img/covers/ol-2021.png"
  },
  {
    "type": "cover",
    "year": 2021,
    "title": "1,3-Diradicals Embedded in Curved Paraphenylene Units: Singlet versus Triplet State and In-Plane Aromaticity",
    "caption": "<i>J. Am. Chem. Soc.</i>, <b>2021</b>, <i>143</i>, 7426–7439.",
    "image": "assets/img/covers/jacs-2021.png"
  },
  {
    "type": "paper",
    "year": 2026,
    "title": "DiRadAtlas: A Curated Database and Research Platform of π-Conjugated Diradicals and Diradicaloids",
    "tags": ["OA"],
    "authors": "<span class=\"me\">Zhe Wang</span>,<sup>*</sup> Tadashi Mori<sup>*</sup>",
    "venue": "<i>ChemRxiv</i>, <b>2026</b>.",
    "journalFull": "ChemRxiv",
    "issue": "",
    "image": "assets/img/pubs/wang2026diradatlas.png",
    "doi": "10.26434/chemrxiv.15013503/v1",
    "links": {
      "DOI": "https://doi.org/10.26434/chemrxiv.15013503/v1",
      "PREPRINT": "https://doi.org/10.26434/chemrxiv.15013503/v1",
      "PDF": "https://wongzit.github.io/assets/pdf/wang2026diradatlas.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/wang2026diradatlas_esi.pdf"
    },
    "abstract": "Literature-reported properties of π-conjugated diradicals and diradicaloids are notoriously difficult to compare rigorously due to the use of disparate molecular models, computational ansatz, and experimental conditions. To address this, we developed DiRadAtlas, a webbased interactive database wherein each entry represents a specific compound or computational model as reported in the literature for a defined purpose. Utilizing AI-assisted extraction, we collected 70,569 property values from 1,001 primary sources, systematically cross-checking all values against the original documents. The resulting collection comprises 31,949 molecular entries and comprehensively covers diradical character, optical absorption, redox potentials, optical and electronic gaps, and singlet–triplet energy gaps. Through the web interface, researchers can browse by molecular scaffold and readily inspect the specific methods and conditions associated with each reported value. A local edition further enhances utility by adding search functions by property range, side-by-side comparisons, data plotting, and the export of selected observables with their corresponding references. Two case studies illustrate the utility of DiRadAtlas in identifying intra-family trends and examining methodological dependencies: (i) across three benzo-fused diindenoanthracene models, the magnitude of the calculated singlet–triplet energy gap decreases as diradical character increases; and (ii) a comparison of two unsubstituted zethrenes demonstrates the severe deviation in calculated singlet–triplet energy gaps for a single molecule, where restricting the calculation to a closed-shell treatment increased the gap energy threefold compared to a broken-symmetry approach, even when utilizing the identical density functional. DiRadAtlas is freely accessible to the community at https://wongzit.github.io/DiRadAtlas.",
    "bibtex": "@article{wang2026diradatlas,\n  title = {DiRadAtlas: A Curated Database and Research Platform of π-Conjugated Diradicals and Diradicaloids},\n  author = {Wang, Zhe and Zhu, Yikun and Wei, Zheng and Mori, Tadashi},\n  journal = {ChemRxiv},\n  year = {2026},\n  volume = {},\n  issue = {},\n  pages = {},\n  doi = {10.26434/chemrxiv.15013503/v1}\n}"
  },
  {
    "type": "paper",
    "year": 2026,
    "title": "Poly(pentafulvalene)s: One-Dimensional Conjugated Hydrocarbons toward Stable and Narrow-Bandgap Polyenes",
    "tags": ["OA"],
    "authors": "Shu I. Takagi, Ibuki Nakamura, <span class=\"me\">Zhe Wang</span>, Masahiro Hayakawa, Ryosuke Kamimura, Akinori Saeki, Yuh Hijikata, Aiko Fukazawa<sup>*</sup>",
    "venue": "<i>ChemRxiv</i>, <b>2026</b>.",
    "journalFull": "ChemRxiv",
    "issue": "",
    "image": "assets/img/pubs/cr_logo.png",
    "doi": "10.26434/chemrxiv.15011251/v1",
    "links": {
      "DOI": "https://doi.org/10.26434/chemrxiv.15011251/v1",
      "PREPRINT": "https://doi.org/10.26434/chemrxiv.15011251/v1",
      "PDF": "https://wongzit.github.io/assets/pdf/takagi2026poly.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/takagi2026poly_esi.pdf"
    },
    "abstract": "Polyacetylene is the archetypal narrow-bandgap conjugated polymer, yet its high-lying HOMO renders it air-sensitive, and aromatic alternatives sacrifice the small bandgap inherent to a polyene backbone. Here we show that embedding the polyene in a dibenzopentafulvalene (DBF) framework affords a stable, narrow-bandgap polyene analog. Poly(dibenzopentafulvalene) (polyDBF) was synthesized by Kosugi–Migita–Stille polycondensation; its thin film absorbed up to 995 nm (optical bandgap 1.25 eV) and, unlike polyacetylene, persisted for days in air. Because intermolecular interactions in the solid state and chain-length dispersity preclude isolating the intrinsic electronic structure of each polymer, we synthesized soluble, monodisperse oligomers [1]DBF–[5]DBF up to the pentamer. Extrapolation of their longest-wavelength absorptions yielded an intrinsic optical bandgap of 1.64 eV for the ideal polymer, which is substantially narrower than that of polyene (2.03 eV) and even than PEDOT (1.92 eV), a benchmark narrow-bandgap homopolymer, as obtained by the same analysis. Quantum-chemical calculations trace this narrowing to the combined effects of cross-conjugation and five-membered-ring cyclization, which selectively lower the LUMO. Consistent with our earlier oligomer series up to [3]DBF, the longer oligomers further sustain reversible multi-electron reduction, reaching an eight-electron reduction in [4]DBF. These results establish DBF as a building block that narrows the polyene bandgap while conferring ambient stability, and provide a design principle for stable narrow-bandgap hydrocarbon homopolymers grounded in their intrinsic electronic structure.",
    "bibtex": "@article{takagi2026poly,\n  title = {Poly(pentafulvalene)s: One-Dimensional Conjugated Hydrocarbons toward Stable and Narrow-Bandgap Polyenes},\n  author = {Takagi, Shu I. and Nakamura, Ibuki and Wang, Zhe and Hayakawa, Masahiro and Kamimura, Ryosuke and Saeki, Akinori and Hijikata, Yuh and Fukazawa, Aiko},\n  journal = {ChemRxiv},\n  year = {2026},\n  volume = {},\n  issue = {},\n  pages = {},\n  doi = {10.26434/chemrxiv.15011251/v1}\n}"
  },
  {
    "type": "paper",
    "year": 2026,
    "title": "Interplay of Aromaticity and Coulomb Repulsion in the Electronic Structure of a Dimeric Pentafulvalene Upon Multi-Electron Uptake",
    "tags": ["OA"],
    "authors": "<span class=\"me\">Zhe Wang</span>, Yikun Zhu, Zheng Wei, Herdya S. Torchon, Shu I. Takagi, Marina A. Petrukhina,<sup>*</sup> Aiko Fukazawa<sup>*</sup>",
    "venue": "<i>ChemRxiv</i>, <b>2026</b>.",
    "journalFull": "ChemRxiv",
    "issue": "",
    "image": "assets/img/pubs/cr_logo.png",
    "doi": "10.26434/chemrxiv.15011124/v1",
    "links": {
      "DOI": "https://doi.org/10.26434/chemrxiv.15011124/v1",
      "PREPRINT": "https://doi.org/10.26434/chemrxiv.15011124/v1",
      "PDF": "https://wongzit.github.io/assets/pdf/wang2026interplay.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/wang2026interplay_esi.pdf"
    },
    "abstract": "Multielectron reduction of finite one-dimensional (1D) π-conjugated hydrocarbons remains poorly understood because such frameworks are usually unstable due to charge accumulation in the absence of electron-withdrawing substituents. Here, we investigate the reduction of dibenzopentafulvalene dimers ([2]DBFs), a rare class of quasi-1D conjugated hydrocarbons that exhibit unusual stability toward multi-electron reduction and contain four indenylidene subunits that can each become aromatic upon reduction, raising the question of where the excess electrons reside. Chemical reduction of [2]DBFs with alkali metal-based reductants afforded dianionic and tetraanionic species, which were characterized by electronic absorption spectroscopy, NMR spectroscopy, single-crystal X-ray diffraction, and complementary quantum chemical calculations. The dianions accommodate excess negative charge at the outer indenylidene subunits, where Coulomb repulsion is minimized by charge separation while gaining 10π Hückel aromaticity. In contrast, upon four-electron reduction, all four indenylidene subunits become aromatic, and the excess charge becomes more broadly distributed and can extend to the end-capping phenyl groups even at the expense of the aromatic character of the end-capping benzene rings. The solid-state structures further reveal that the observed charge distributions are strongly influenced by the spatial arrangement of counter cations. These results identify local aromatization, Coulomb repulsion, and countercation position as competing factors that determine where electrons reside in multiply charged finite 1D π-conjugated hydrocarbons.",
    "bibtex": "@article{wang2026interplay,\n  title = {Interplay of Aromaticity and Coulomb Repulsion in the Electronic Structure of a Dimeric Pentafulvalene Upon Multi-Electron Uptake},\n  author = {Wang, Zhe and Zhu, Yikun and Wei, Zheng and Torchon, Herdya S. and Takagi, Shu I. and Petrukhina, Marina A. and Fukazawa, Aiko},\n  journal = {ChemRxiv},\n  year = {2026},\n  volume = {},\n  issue = {},\n  pages = {},\n  doi = {10.26434/chemrxiv.15011124/v1}\n}"
  },
  {
    "type": "paper",
    "year": 2026,
    "title": "Photophysical properties, halochromism and applications of novel Lophines as inkless writing material and in pH responsive fluorescent calcium alginate hydrogel beads",
    "authors": "Subhash B. Patel, Vidhi V. Bhopekar, Bharvi M. Patel, <span class=\"me\">Zhe Wang</span>, Tadashi Mori, Gajendrasinh B. Raolji, Sasikumar T. Kuttappan, Paresh D. Zalavadiya, Sachin G. Modha<sup>*</sup>",
    "venue": "<i>J. Lumin.</i>, <b>2026</b>, <i>300</i>, 122227.",
    "journalFull": "Journal of Luminescence",
    "issue": "",
    "image": "assets/img/pubs/patel2026photophysical.png",
    "doi": "10.1016/j.jlumin.2026.122227",
    "links": {
      "DOI": "https://doi.org/10.1016/j.jlumin.2026.122227",
      "PDF": "https://wongzit.github.io/assets/pdf/patel2026photophysical.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/patel2026photophysical_esi.pdf"
    },
    "abstract": "Acetylene-containing lophines were synthesized through a sequential approach involving triaryl imidazole formation followed by Sonogashira coupling. The compounds displayed pronounced halochromic behaviour in DMSO solution, emitting bright blue fluorescence in acidic conditions and bright green fluorescence in alkaline media under long-wavelength UV light. Solvatochromic and halochromic properties were systematically investigated across various solvents and pH conditions, and their acid-base dissociation constants were determined. The compounds were successfully applied in an ‘inkless’ secret messaging system on paper, where messages written with the lophine solutions remained invisible under visible light but revealed bright blue fluorescent patterns under long UV illumination. Additionally, the halochromic response enabled the preparation of pH-responsive fluorescent calcium alginate hydrogel beads, which exhibited distinct blue-to-green fluorescence transitions from acidic to alkaline pH. This work highlights the potential of TMS-acetylene and terminal acetylene-functionalized lophines as versatile stimuli-responsive fluorophores for smart materials and forensic applications.",
    "bibtex": "@article{patel2026photophysical,\n  title = {Photophysical properties, halochromism and applications of novel Lophines as inkless writing material and in pH responsive fluorescent calcium alginate hydrogel beads},\n  author = {Patel, Subhash B. and Bhopekar, Vidhi V. and Patel, Bharvi M. and Wang, Zhe and Mori, Tadashi and Raolji, Gajendrasinh B. and Kuttappan, Sasikumar T. and Zalavadiya, Paresh D. and Modha, Sachin G.},\n  journal = {J. Lumin.},\n  year = {2026},\n  volume = {300},\n  issue = {},\n  pages = {122227},\n  doi = {10.1016/j.jlumin.2026.122227}\n}"
  },
  {
    "type": "paper",
    "year": 2026,
    "title": "Controlling through-space spin coupling <i>via</i> spin-density contact in helical diradicaloids: insights from fluoreno[3,4-<i>c</i>]fluorene",
    "authors": "<span class=\"me\">Zhe Wang</span>,<sup>*</sup> Nobuhito Kishimoto, Koki Nakatsu, Tadashi Mori<sup>*</sup>",
    "venue": "<i>Chem. Commun.</i>, <b>2026</b>, <i>62</i> (<i>83</i>), 21047-21051.",
    "journalFull": "Chemical Communications",
    "issue": "83",
    "image": "assets/img/pubs/wang2026controlling.png",
    "doi": "10.1039/d6cc05316e",
    "links": {
      "DOI": "https://doi.org/10.1039/d6cc05316e",
      "PREPRINT": "https://doi.org/10.26434/chemrxiv.15007137/v1",
      "PDF": "https://wongzit.github.io/assets/pdf/wang2026controlling.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/wang2026controlling_esi.pdf"
    },
    "abstract": "Harnessing through-space interaction for organic spintronics requires a clear understanding of how spatial overlap dictates spin–spin coupling.",
    "bibtex": "@article{wang2026controlling,\n  title = {Controlling through-space spin coupling via spin-density contact in helical diradicaloids: insights from fluoreno[3,4-c]fluorene},\n  author = {Wang, Zhe and Kishimoto, Nobuhito and Nakatsu, Koki and Mori, Tadashi},\n  journal = {Chem. Commun.},\n  year = {2026},\n  volume = {62},\n  issue = {83},\n  pages = {21047-21051},\n  doi = {10.1039/d6cc05316e}\n}"
  },
  {
    "type": "paper",
    "year": 2026,
    "title": "A Persistent Ni(0)–Pentalene Complex with High Fluxionality: Does Stronger Antiaromaticity Promote Metal–Ligand Interactions?",
    "tags": ["OA"],
    "authors": "Riina Kuwata, Takefumi Imanishi, Shota Hasegawa, <span class=\"me\">Zhe Wang</span>, Junichi Usuba, Kosuke Yasui, Muhammad Usama Gul Khan, Judy I. Wu, Yuta Uetake,<sup>*</sup> Aiko Fukazawa<sup>*</sup>",
    "venue": "<i>J. Am. Chem. Soc.</i>, <b>2026</b>, <i>148</i> (<i>20</i>), 20974–20984.",
    "journalFull": "Journal of the American Chemical Society",
    "issue": "20",
    "image": "assets/img/pubs/kuwata2026a.png",
    "doi": "10.1021/jacs.6c05255",
    "links": {
      "DOI": "https://doi.org/10.1021/jacs.6c05255",
      "PREPRINT": "https://doi.org/10.26434/chemrxiv-2025-l8c87-v2",
      "PDF": "https://wongzit.github.io/assets/pdf/kuwata2026a.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/kuwata2026a_esi.pdf"
    },
    "abstract": "Despite the long-standing use of transition metal complexation for stabilizing antiaromatic hydrocarbons, the underlying factors that govern their coordination behavior remain unclear. A Ni(0) complex, [Ni(cod)(<b>1</b>)], featuring a benzothiophene-S,S-dioxide-fused pen-talene ligand, was synthesized and characterized, and compared to a benzothiophene-fused analog, [Ni(cod)(<b>2</b>)], which bears a more antiaromatic yet less electron-accepting pentalene ligand. Single-crystal X-ray diffraction, X-ray absorption spectroscopy, and variable-temperature NMR, combined with computational analyses, reveal that the enhanced stability of [Ni(cod)(<b>1</b>)] arises primarily from sub-stantial π-back donation facilitated by strongly electron-withdrawing SO<sub>2</sub> groups that lower the LUMO energy of <b>1</b>. Comparisons to [Ni(cod)(<b>2</b>)] further demonstrate that a more antiaromatic core does not necessarily lead to stronger coordination to the Ni center. Surprisingly, the robust [Ni(cod)(<b>1</b>)] complex is fluxional in solution; the Ni center migrates reversibly between the two five-membered rings of the pentalene ligand via a bond shift mechanism.",
    "bibtex": "@article{kuwata2026a,\n  title = {A Persistent Ni(0)–Pentalene Complex with High Fluxionality: Does Stronger Antiaromaticity Promote Metal–Ligand Interactions?},\n  author = {Kuwata, Riina and Imanishi, Takefumi and Hasegawa, Shota and Wang, Zhe and Usuba, Junichi and Yasui, Kosuke and Khan, Muhammad Usama Gul and Wu, Judy I. and Uetake, Yuta and Fukazawa, Aiko},\n  journal = {J. Am. Chem. Soc.},\n  year = {2026},\n  volume = {148},\n  issue = {20},\n  pages = {20974--20984},\n  doi = {10.1021/jacs.6c05255}\n}"
  },
  {
    "type": "paper",
    "year": 2026,
    "title": "Conformational Landscapes in the Ground and Excited States Dictate Circularly Polarized Excimer Emission: A Thermodynamic–Kinetic Interplay in Carbazole Dimer Systems",
    "tags": ["OA"],
    "authors": "Tomohiro Kujime, <span class=\"me\">Zhe Wang</span>, Tadashi Mori<sup>*</sup>",
    "venue": "<i>Angew. Chem. Int. Ed.</i>, <b>2026</b>, <i>65</i> (<i>23</i>), e6661486.",
    "journalFull": "Angewandte Chemie International Edition",
    "issue": "23",
    "image": "assets/img/pubs/kujime2026conformational.png",
    "doi": "10.1002/anie.6661486",
    "links": {
      "DOI": "https://doi.org/10.1002/anie.6661486",
      "HTML": "https://resou.osaka-u.ac.jp/ja/research/2026/20260430_1",
      "PDF": "https://wongzit.github.io/assets/pdf/kujime2026conformational.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/kujime2026conformational_esi.pdf"
    },
    "abstract": "We demonstrate that in chiral carbazole dimers, the tt conformer generates intense excimer CPL, while gauche rotamers yield only local emission. In <b>1a</b>, CPL intensifies and red-shifts upon cooling due to greater tt contribution. In contrast, the tert-butyl derivative <b>1b</b> shows weak, temperature-insensitive CPL owing to enhanced accessibility of non-CPL-emissive gauche conformers. This work reveals how subtle substituent and environmental effects modulate excited-state conformational dynamics and chiroptical responses through a thermodynamic–kinetic interplay.",
    "bibtex": "@article{kujime2026conformational,\n  title = {Conformational Landscapes in the Ground and Excited States Dictate Circularly Polarized Excimer Emission: A Thermodynamic–Kinetic Interplay in Carbazole Dimer Systems},\n  author = {Kujime, Tomohiro and Wang, Zhe and Mori, Tadashi},\n  journal = {Angew. Chem. Int. Ed.},\n  year = {2026},\n  volume = {65},\n  issue = {23},\n  pages  = {e6661486},\n  doi  = {10.1002/anie.6661486}\n}"
  },
  {
    "type": "paper",
    "year": 2024,
    "title": "py.Aroma: An Intuitive Graphical User Interface for Diverse Aromaticity Analyses",
    "tags": ["OA"],
    "authors": "<span class=\"me\">Zhe Wang</span><sup>*</sup>",
    "venue": "<i>Chemistry</i>, <b>2024</b>, <i>6</i> (<i>6</i>), 1692–1703.",
    "journalFull": "Chemistry",
    "issue": "6",
    "image": "assets/img/pubs/wang2024pyaroma.png",
    "doi": "10.3390/chemistry6060103",
    "links": {
      "DOI": "https://doi.org/10.3390/chemistry6060103",
      "PREPRINT": "https://doi.org/10.26434/chemrxiv-2024-mjmj8",
      "HTML": "https://wongzit.github.io/program/pyaroma/",
      "PDF": "https://wongzit.github.io/assets/pdf/wang2024pyaroma.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/wang2024pyaroma_esi.pdf"
    },
    "abstract": "The nucleus-independent chemical shift (NICS) criterion plays a significant role in evaluating (anti-)aromaticity. While readily accessible even for non-computational chemists, adding ghost atoms for multi-points NICS evaluations poses a significant challenge. In this article, I introduce py.Aroma 4, a freely available and open-source Python package designed specifically for analyzing (anti-)aromaticity. Through its user-friendly graphical interface, py.Aroma simplifies and enhances aromaticity analyses by offering key features such as HOMA/HOMER index computation, Gaussian-type input file generation for diverse NICS calculations and corresponding output processing, NMR spectra plotting, and generating computational supporting information (SI) for scientific manuscripts. Additionally, NICS<sub>⊥</sub> is suggested for evaluating (anti-)aromaticity for non-planar or tilted rings. Pre-compiled executables for macOS and Windows are available at https://wongzit.github.io/program/pyaroma. Make facilitate accessibility for users lacking programming experience or time constraints.",
    "bibtex": "@article{wang2024pyaroma,\n  title = {py.Aroma: An Intuitive Graphical User Interface for Diverse Aromaticity Analyses},\n  author = {Wang, Zhe},\n  journal = {Chemistry},\n  year = {2024},\n  volume = {6},\n  issue = {6},\n  pages = {1692--1703},\n  doi = {10.3390/chemistry6060103}\n}"
  },
  {
    "type": "paper",
    "year": 2023,
    "title": "Energetically More Stable Singlet Cyclopentane-1,3-diyl Diradical with π-Single Bonding Character than the Corresponding σ-Single Bonded Compound",
    "authors": "Qian Liu, Keita Onishi, Yuki Miyazawa, <span class=\"me\">Zhe Wang</span>, Sayaka Hatano, Manabu Abe<sup>*</sup>",
    "venue": "<i>J. Am. Chem. Soc.</i>, <b>2023</b>, <i>145</i> (<i>49</i>), 27089–27094.",
    "journalFull": "Journal of the American Chemical Society",
    "issue": "49",
    "image": "assets/img/pubs/onishi2023energetically.png",
    "doi": "10.1021/jacs.3c10971",
    "links": {
      "DOI": "https://doi.org/10.1021/jacs.3c10971",
      "PDF": "https://wongzit.github.io/assets/pdf/onishi2023energetically.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/onishi2023energetically_esi.pdf"
    },
    "abstract": "Carbon–carbon σ-single bonds are crucial for constructing molecules like ethane derivatives (R<sub>3</sub>C–CR<sub>3</sub>), which are composed of tetrahedral four-coordinate carbons. Molecular functions, such as light absorption or emission, originate from the π-bonds existing in ethylene derivatives (R<sub>2</sub>C═CR<sub>2</sub>). In this study, a relatively stable cyclopentane-1,3-diyl species with π-single bonding system (C−π–C) with planar four-coordinate carbons is constructed. This diradicaloid is energetically more stable than the corresponding σ-single bonding system. The π-electron single bonding system provides deeper insights into the chemical bonding and the physical properties derived from the small energy gaps between the bonding and antibonding molecular orbitals.",
    "bibtex": "@article{onishi2023energetically,\n  title = {Energetically More Stable Singlet Cyclopentane-1,3-diyl Diradical with π-Single Bonding Character than the Corresponding σ-Single Bonded Compound},\n  author = {Liu, Qian and Onishi, Keita and Miyazawa, Yuki and Wang, Zhe and Hatano, Sayaka and Abe, Manabu},\n  journal = {J. Am. Chem. Soc.},\n  year = {2023},\n  volume = {145},\n  issue = {49},\n  pages = {27089--27094},\n  doi = {10.1021/jacs.3c10971}\n}"
  },
  {
    "type": "paper",
    "year": 2023,
    "title": "Generation and Characterization of a Tetraradical Embedded in a Curved Cyclic Paraphenylene Unit",
    "authors": "Yuki Miyazawa, <span class=\"me\">Zhe Wang</span>, Sayaka Hatano, Ryukichi Takagi, Hideto Matsuoka,<sup>*</sup> Naoka Amamizu, Yasutaka Kitagawa,<sup>*</sup> Eiichi Kayahara, Shigeru Yamago, Manabu Abe<sup>*</sup>",
    "venue": "<i>Chem. Eur. J.</i>, <b>2023</b>, <i>29</i> (<i>42</i>), e202301009.",
    "journalFull": "Chemistry – A European Journal",
    "issue": "42",
    "image": "assets/img/pubs/miyazawa2023generation.png",
    "doi": "10.1002/chem.202301009",
    "links": {
      "DOI": "https://doi.org/10.1002/chem.202301009",
      "PDF": "https://wongzit.github.io/assets/pdf/miyazawa2023generation.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/miyazawa2023generation_esi.pdf"
    },
    "abstract": "Unique spin–spin (magnetic) interactions, ring-size effects on ground-state spin multiplicity, and in-plane aromaticity has been found in localized 1,3-diradicals embedded in curved benzene structures such as cycloparaphenylene (CPP). In this study, we characterized the magnetic interactions in a tetraradical consisting of two localized 1,3-diradical units connected by p-quaterphenyl within a curved CPP skeleton by electron paramagnetic resonance (EPR) spectroscopy and quantum chemical calculations. Persistent triplet species with zero-field splitting parameters similar to those of a triplet 1,3-diphenylcyclopentane-1,3-diyl diradical were observed by continuous wave (CW) or pulsed X-band EPR measurements. The quintet state derived from the ferromagnetic interaction between the two triplet diradical moieties was not detected at 20 K under glassy matrix conditions. At the B3LYP/6-31G(d) level of theory, the singlet state was lower in energy than the triplet and quintet states. These findings will aid in the development of open-shell species for material science application.",
    "bibtex": "@article{miyazawa2023generation,\n  title = {Generation and Characterization of a Tetraradical Embedded in a Curved Cyclic Paraphenylene Unit},\n  author = {Miyazawa, Yuki and Wang, Zhe and Hatano, Sayaka and Takagi, Ryukichi and Matsuoka, Hideto and Amamizu, Naoka and Kitagawa, Yasutaka and Kayahara, Eiichi and Yamago, Shigeru and Abe, Manabu},\n  journal = {Chem. Eur. J.},\n  year = {2023},\n  volume = {29},\n  issue = {42},\n  pages = {e202301009},\n  doi = {10.1002/chem.202301009}\n}"
  },
  {
    "type": "paper",
    "year": 2022,
    "title": "Impacts of Solvent and Alkyl Chain Length on the Lifetime of Singlet Cyclopentane-1,3-diyl Diradicaloids with π-Single Bonding",
    "authors": "Qian Liu, <span class=\"me\">Zhe Wang</span>, Manabu Abe<sup>*</sup>",
    "venue": "<i>J. Org. Chem.</i>, <b>2022</b>, <i>87</i> (<i>3</i>), 1858–1866.",
    "journalFull": "The Journal of Organic Chemistry",
    "issue": "3",
    "image": "assets/img/pubs/liu2022impacts.png",
    "doi": "10.1021/acs.joc.1c02895",
    "links": {
      "DOI": "https://doi.org/10.1021/acs.joc.1c02895",
      "PDF": "https://wongzit.github.io/assets/pdf/liu2022impacts.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/liu2022impacts_esi.pdf"
    },
    "abstract": "The singlet 2,2-dialkoxycyclopentane-1,3-diyl diradicaloids are not only the important key intermediates in the process of bond homolysis but are also attracting attention as π-single bonding compounds. In the present study, the effects of solvent viscosity <i>η</i> (0.24–125.4 mPa s) and polarity <i>π</i>* (−0.11 to 1.00 kcal mol<sup>–1</sup>) on the reactivity of localized singlet diradicaloids were thoroughly investigated using 18 different solvents including binary mixed solvent systems containing ionic liquids. In low-<i>η</i> solvents (<i>η</i> < 1 mPa s), the lifetimes of singlet diradicaloids, which are determined by the rate constant for the isomerization of π-single-bonded singlet diradicaloids to the σ-bonded isomer, were substantially dependent on <i>π</i>*. Slower isomerization was observed in more polar solvents. In high-<i>η</i> solvents (<i>η</i> > 2 mPa s), the rate of isomerization was largely influenced by <i>η</i> in addition to <i>π</i>*. Slower isomerization was observed in more viscous solvents. Experimental results demonstrated the crucial roles of both solvent polarity and viscosity in the reactivity of singlet diradicaloids and thus clarified the characters of singlet diradicaloids and molecular motions during the chemical transformation. The dynamic solvent effect was further proved by a long alkyl chain introduced at a remote position of the reaction site.",
    "bibtex": "@article{liu2022impacts,\n  title = {Impacts of Solvent and Alkyl Chain Length on the Lifetime of Singlet Cyclopentane-1,3-diyl Diradicaloids with π-Single Bonding},\n  author = {Liu, Qian and Wang, Zhe and Abe, Manabu},\n  journal = {J. Org. Chem.},\n  year = {2022},\n  volume = {87},\n  issue = {3},\n  pages = {1858--1866},\n  doi = {10.1021/acs.joc.1c02895}\n}"
  },
  {
    "type": "review",
    "year": 2021,
    "title": "New Insights into Bond Homolysis Process and Discovery of Novel Bonding System (C–π–C) by Generating Long-lived Singlet Diradicals",
    "tags": ["OA"],
    "authors": "Manabu Abe,<sup>*</sup> <span class=\"me\">Zhe Wang</span>, Rikuo Akisaka",
    "venue": "<i>AsiaChem</i>, <b>2021</b>, <i>2</i> (<i>1</i>), 32–41.",
    "journalFull": "AsiaChem",
    "issue": "1",
    "image": "assets/img/pubs/abe2021new.png",
    "doi": "10.51167/acm00020.51167/acm00021",
    "links": {
      "DOI": "https://doi.org/10.51167/acm00020.51167/acm00021",
      "PDF": "https://wongzit.github.io/assets/pdf/abe2021new.pdf"
    },
    "abstract": "In recent years, low-valent chemical species such as radicals and carbenes, which have been recognized as short-lived intermediates, have been isolated by appropriate molecular design, and their chemical properties have been investigated in detail experimentally. In particular, the discovery of isolable carbenes, which are now widely used as indispensable ligands in coordination chemistry and synthetic organic chemistry, has enabled the development of novel highly active catalysts.",
    "bibtex": "@article{abe2021new,\n  title = {New Insights into Bond Homolysis Process and Discovery of Novel Bonding System (C–π–C) by Generating Long-lived Singlet Diradicals},\n  author = {Abe, Manabu and Wang, Zhe and Akisaka, Rikuo},\n  journal = {AsiaChem},\n  year = {2021},\n  volume = {2},\n  issue = {1},\n  pages = {32--41},\n  doi = {10.51167/acm00020.51167/acm00021}\n}"
  },
  {
    "type": "review",
    "year": 2021,
    "title": "Singly Occupied Molecular Orbital−Highest Occupied Molecular Orbital (SOMO−HOMO) Conversion",
    "tags": ["OA"],
    "authors": "Ryo Murata, <span class=\"me\">Zhe Wang</span>, Manabu Abe<sup>*</sup>",
    "venue": "<i>Aust. J. Chem.</i>, <b>2021</b>, <i>74</i> (<i>12</i>), 827–837.",
    "journalFull": "Australian Journal of Chemistry",
    "issue": "12",
    "image": "assets/img/pubs/murata2021singly.png",
    "doi": "10.1071/ch21186",
    "links": {
      "DOI": "https://doi.org/10.1071/ch21186",
      "PDF": "https://wongzit.github.io/assets/pdf/murata2021singly.pdf"
    },
    "abstract": "Singly occupied molecular orbital−highest occupied molecular orbital (SOMO−HOMO) conversion (inversion), SHC, is a phenomenon in which the SOMO is lower in energy than the doubly occupied molecular orbitals (DOMO, HOMO). A non-Aufbau electronic structure leads to unique properties such as a switch in bond dissociation energy and the generation of high-spin species on one-electron oxidation. In addition, the pronounced photostability of these species has been reported recently for application in organic light-emitting devices. In this review article, we summarise the chemistry of SOMO−HOMO converted (inverted) species reported to date.",
    "bibtex": "@article{murata2021singly,\n  title = {Singly Occupied Molecular Orbital−Highest Occupied Molecular Orbital (SOMO−HOMO) Conversion},\n  author = {Murata, Ryo and Wang, Zhe and Abe, Manabu},\n  journal = {Aust. J. Chem.},\n  year = {2021},\n  volume = {74},\n  issue = {12},\n  pages = {827--837},\n  doi = {10.1071/ch21186}\n}"
  },
  {
    "type": "review",
    "year": 2021,
    "title": "Long-lived localised singlet diradicaloids with carbon–carbon π-single bonding (C–π–C)",
    "authors": "<span class=\"me\">Zhe Wang</span>, Pinky Yadav, Manabu Abe<sup>*</sup>",
    "venue": "<i>Chem. Commun.</i>, <b>2021</b>, <i>57</i> (<i>86</i>), 11301–11309.",
    "journalFull": "Chemical Communications",
    "issue": "86",
    "image": "assets/img/pubs/wang2021long.png",
    "doi": "10.1039/d1cc04581d",
    "links": {
      "DOI": "https://doi.org/10.1039/d1cc04581d",
      "HTML": "https://www.hiroshima-u.ac.jp/news/67783",
      "PDF": "https://wongzit.github.io/assets/pdf/wang2021long.pdf"
    },
    "abstract": "Localised singlet cyclopentane-1,3-diyl diradicaloids have been considered promising candidates for constructing carbon–carbon π-single bonds (C–π–C). However, the high reactivity during formation of the σ-bond has limited a deeper investigation of its unique chemical properties. In this feature article, recent progress in kinetic stabilisation based on the “stretch effect” and the “solvent dynamic effect” induced by the macrocyclic system is summarised. Singlet diradicaloids S-<b>DR4a</b>/<b>b</b> and S-<b>DR4d</b> containing macrocyclic rings showed much longer lifetimes at 293 K (14 μs for S-<b>DR4a</b> and 156 μs for S-<b>DR4b</b> in benzene) compared to the parent singlet diradicaloid S-<b>DR2</b> having no macrocyclic ring (209 ns in benzene). Furthermore, the dynamic solvent effect in viscous solvents was observed for the first time in intramolecular σ-bond formation, the lifetime of S-<b>DR4d</b> increased to 400 μs in the viscous solvent glycerin triacetin at 293 K. The experimental results proved the validity of the “stretch effect” and the “solvent dynamic effect” on the kinetic stabilisation of singlet cyclopentane-1,3-diyl diradicaloids, and provided a strategy for isolating the carbon–carbon π-single bonded species (C–π–C), and towards a deeper understanding of the nature of chemical bonding.",
    "bibtex": "@article{wang2021long,\n  title = {Long-lived localised singlet diradicaloids with carbon–carbon π-single bonding (C–π–C)},\n  author = {Wang, Zhe and Yadav, Pinky and Abe, Manabu},\n  journal = {Chem. Commun.},\n  year = {2021},\n  volume = {57},\n  issue = {86},\n  pages = {11301--11309},\n  doi = {10.1039/d1cc04581d}\n}"
  },
  {
    "type": "paper",
    "year": 2021,
    "title": "SOMO–HOMO Conversion in Triplet Cyclopentane-1,3-diyl Diradicals",
    "tags": ["OA"],
    "authors": "<span class=\"me\">Zhe Wang</span>, Ryo Murata, Manabu Abe<sup>*</sup>",
    "venue": "<i>ACS Omega</i>, <b>2021</b>, <i>6</i> (<i>35</i>), 22773–22779.",
    "journalFull": "ACS Omega",
    "issue": "35",
    "image": "assets/img/pubs/wang2021somo.png",
    "doi": "10.1021/acsomega.1c03125",
    "links": {
      "DOI": "https://doi.org/10.1021/acsomega.1c03125",
      "PDF": "https://wongzit.github.io/assets/pdf/wang2021somo.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/wang2021somo_esi.pdf"
    },
    "abstract": "According to the Aufbau principle, singly occupied molecular orbitals (SOMOs) are energetically higher lying than a highest doubly occupied molecular orbital (HOMO) in the electronically ground state of radicals. However, in the last decade, SOMO–HOMO-converted species have been reported in a limited group of radicals, such as distonic anion radicals and nitroxides. In this study, SOMO–HOMO conversion was observed in triplet 2,2-difluorocyclopentane-1,3-diyl diradicals <b>DR3F1</b>, <b>DR4F1</b>, and 2-fluorocyclopentante-1,3-diyl diradical <b>DR3HF1</b>, which contain the anthracyl unit at the remote position. The high HOMO energy in the anthracyl moiety and the low-lying SOMO–1 due to the fluoro-substituent effect are the key to the SOMO–HOMO conversion phenomenon. Furthermore, the cation radical <b>DR3F1</b>+ generated through the one-electron oxidation of <b>DR3F1</b> was found to be a SOMO–HOMO-converted monoradical.",
    "bibtex": "@article{wang2021somo,\n  title = {SOMO–HOMO Conversion in Triplet Cyclopentane-1,3-diyl Diradicals},\n  author = {Wang, Zhe and Murata, Ryo and Abe, Manabu},\n  journal = {ACS Omega},\n  year = {2021},\n  volume = {6},\n  issue = {35},\n  pages = {22773--22779},\n  doi = {10.1021/acsomega.1c03125}\n}"
  },
  {
    "type": "paper",
    "year": 2021,
    "title": "SOMO–HOMO Conversion in Triplet Carbenes",
    "authors": "Ryo Murata, <span class=\"me\">Zhe Wang</span>, Yuki Miyazawa, Ivana Antol,<sup>*</sup> Shigeru Yamago, Manabu Abe<sup>*</sup>",
    "venue": "<i>Org. Lett.</i>, <b>2021</b>, <i>23</i> (<i>13</i>), 4955–4959.",
    "journalFull": "Organic Letters",
    "issue": "13",
    "image": "assets/img/pubs/murata2021somo.png",
    "doi": "10.1021/acs.orglett.1c01137",
    "links": {
      "DOI": "https://doi.org/10.1021/acs.orglett.1c01137",
      "HTML": "https://www.hiroshima-u.ac.jp/news/65243",
      "PDF": "https://wongzit.github.io/assets/pdf/murata2021somo.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/murata2021somo_esi.pdf"
    },
    "abstract": "In this study, the SOMO–HOMO conversion has been shown for the first time in triplet carbenes embedded in cycloparaphenylene units. The high-lying HOMO originating from the curved π-conjugated system and the low-lying SOMO–1 originating due to the small carbene angle are the key to endowing this interesting electronic configuration. Furthermore, simple planar triplet carbenes such as fluorenylidene were found to possess SOMO–HOMO energy-converted electronic configurations.",
    "bibtex": "@article{murata2021somo,\n  title = {SOMO–HOMO Conversion in Triplet Carbenes},\n  author = {Murata, Ryo and Wang, Zhe and Miyzawa, Yuki and Antol, Ivana and Yamago, Shigeru and Abe, Manabu},\n  journal = {Org. Lett.},\n  year = {2021},\n  volume = {23},\n  issue = {13},\n  pages = {4955--4959},\n  doi = {10.1021/acs.orglett.1c01137}\n}"
  },
  {
    "type": "paper",
    "year": 2021,
    "title": "1,3-Diradicals Embedded in Curved Paraphenylene Units: Singlet versus Triplet State and In-Plane Aromaticity",
    "authors": "Yuki Miyazawa, <span class=\"me\">Zhe Wang</span>, Misaki Matsumoto, Sayaka Hatano, Ivana Antol,<sup>*</sup> Eiichi Kayahara, Shigeru Yamago,<sup>*</sup> Manabu Abe<sup>*</sup>",
    "venue": "<i>J. Am. Chem. Soc.</i>, <b>2021</b>, <i>143</i> (<i>19</i>), 7426–7439.",
    "journalFull": "Journal of the American Chemical Society",
    "issue": "19",
    "image": "assets/img/pubs/miyazawa2021diradicals.png",
    "doi": "10.1021/jacs.1c01329",
    "links": {
      "DOI": "https://doi.org/10.1021/jacs.1c01329",
      "HTML": "https://www.chem-station.com/blog/2021/09/cpp.html",
      "PDF": "https://wongzit.github.io/assets/pdf/miyazawa2021diradicals.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/miyazawa2021diradicals_esi.pdf"
    },
    "abstract": "Curved π-conjugated molecules and open-shell structures have attracted much attention from the perspective of fundamental chemistry, as well as materials science. In this study, the chemistry of 1,3-diradicals (<b>DR</b>s) embedded in curved cycloparaphenylene (<b>CPP</b>s) structures, <b>DR</b>-(n+3)<b>CPP</b>s (n = 0–5), was investigated to understand the effects of the curvature and system size on the spin–spin interactions and singlet versus triplet state, as well as their unique characteristics such as in-plane aromaticity. A triplet ground state was predicted for the larger 1,3-diradicals, such as the seven- and eight-paraphenylene-unit-containing diradicals <b>DR</b>-<b>7CPP</b> (n = 4) and <b>DR</b>-<b>8CPP</b> (n = 5), by quantum chemical calculations. The smaller-sized diradicals <b>DR</b>-(n+3)<b>CPP</b>s (n = 0–3) were found to possess singlet ground states. Thus, the ground-state spin multiplicity is controlled by the size of the paraphenylene cycle. The size effect on the ground-state spin multiplicity was confirmed by the experimental generation of <b>DR</b>-<b>6CPP</b> in the photochemical denitrogenation of its azo-containing precursor (<b>AZ</b>-<b>6CPP</b>). Intriguingly, a unique type of in-plane aromaticity emerged in the smaller-sized singlet states such as S-<b>DR</b>-<b>4CPP</b> (n = 1), as proven by nucleus-independent chemical shift calculations (NICS) and an analysis of the anisotropy of the induced current density (ACID), which demonstrate that homoconjugation between the 1,3-diradical moiety arises because of the curved and distorted bonding system.",
    "bibtex": "@article{miyazawa2021diradicals,\n  title = {1,3-Diradicals Embedded in Curved Paraphenylene Units: Singlet versus Triplet State and In-Plane Aromaticity},\n  author = {Miyazawa, Yuki and Wang, Zhe and Matsumoto, Misaki and Hatano, Sayaka and Antol, Ivana and Kayahara, Eiichi and Yamago, Shigeru and Abe, Manabu},\n  journal = {J. Am. Chem. Soc.},\n  year = {2021},\n  volume = {143},\n  issue = {19},\n  pages = {7426--7439},\n  doi = {10.1021/jacs.1c01329}\n}"
  },
  {
    "type": "paper",
    "year": 2021,
    "title": "Impact of the macrocyclic structure and dynamic solvent effect on the reactivity of a localised singlet diradicaloid with π-single bonding character",
    "tags": ["OA"],
    "authors": "<span class=\"me\">Zhe Wang</span>, Rikuo Akisaka, Sohshi Yabumoto, Tatsuo Nakagawa, Sayaka Hatano, Manabu Abe<sup>*</sup>",
    "venue": "<i>Chem. Sci.</i>, <b>2021</b>, <i>12</i> (<i>2</i>), 613–625.",
    "journalFull": "Chemical Science",
    "issue": "2",
    "image": "assets/img/pubs/wang2021impact.png",
    "doi": "10.1039/d0sc05311b",
    "links": {
      "DOI": "https://doi.org/10.1039/d0sc05311b",
      "HTML": "https://www.hiroshima-u.ac.jp/sci/news/61559",
      "PDF": "https://wongzit.github.io/assets/pdf/wang2021impact.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/wang2021impact_esi.pdf"
    },
    "abstract": "Localised singlet diradicals are key intermediates in bond homolysis processes. Generally, these highly reactive species undergo radical–radical coupling reaction immediately after their generation. Therefore, their short-lived character hampers experimental investigations of their nature. In this study, we implemented the new concept of “stretch effect” to access a kinetically stabilised singlet diradicaloid. To this end, a macrocyclic structure was computationally designed to enable the experimental examination of a singlet diradicaloid with π-single bonding character. The kinetically stabilised diradicaloid exhibited a low carbon–carbon coupling reaction rate of 6.4 × 10<sup>3</sup> s<sup>−1</sup> (155.9 μs), approximately 11 and 1000 times slower than those of the first generation of macrocyclic system (7.0 × 10<sup>4</sup> s<sup>−1</sup>, 14.2 μs) and the parent system lacking the macrocycle (5 × 10<sup>6</sup> s<sup>−1</sup>, 200 ns) at 293 K in benzene, respectively. In addition, a significant dynamic solvent effect was observed for the first time in intramolecular radical–radical coupling reactions in viscous solvents such as glycerin triacetate. This theoretical and experimental study demonstrates that the stretch effect and solvent viscosity play important roles in retarding the σ-bond formation process, thus enabling a thorough examination of the nature of the singlet diradicaloid and paving the way toward a deeper understanding of reactive intermediates.",
    "bibtex": "@article{wang2021impact,\n  title = {Impact of the macrocyclic structure and dynamic solvent effect on the reactivity of a localised singlet diradicaloid with π-single bonding character},\n  author = {Wang, Zhe and Akisaka, Rikuo and Yabumoto, Sohshi and Nakagawa, Tatsuo and Hatano, Sayaka and Abe, Manabu},\n  journal = {Chem. Sci.},\n  year = {2021},\n  volume = {12},\n  issue = {2},\n  pages = {613--625},\n  doi = {10.1039/d0sc05311b}\n}"
  },
  {
    "type": "paper",
    "year": 2018,
    "title": "Extremely Long Lived Localized Singlet Diradicals in a Macrocyclic Structure: A Case Study on the Stretch Effect",
    "authors": "Yuta Harada, <span class=\"me\">Zhe Wang</span>, Shunsuke Kumashiro, Sayaka Hatano, Manabu Abe<sup>*</sup>",
    "venue": "<i>Chem. Eur. J.</i>, <b>2018</b>, <i>24</i> (<i>55</i>), 14808–14815.",
    "journalFull": "Chemistry – A European Journal",
    "issue": "55",
    "image": "assets/img/pubs/harada2018extremely.png",
    "doi": "10.1002/chem.201803076",
    "links": {
      "DOI": "https://doi.org/10.1002/chem.201803076",
      "PDF": "https://wongzit.github.io/assets/pdf/harada2018extremely.pdf",
      "ESI": "https://wongzit.github.io/assets/pdf/harada2018extremely_esi.pdf"
    },
    "abstract": "Localized singlet diradicals have attracted much attention, not only in the field of bond-homolysis chemistry, but also in nonlinear optical materials. In this study, an extremely long lived localized singlet diradical was obtained by using a new molecular design strategy in which it is kinetically stabilized by means of a macrocycle that increases the molecular strain of the corresponding σ-bonded compound. Notably, the lifetime of this diradical (14 μs) is two orders of magnitude longer than that of a standard singlet diradical without a macrocyclic structure (≈0.2 μs) at 293 K. The species is persistent below a temperature of 100 K. In addition to the kinetic stabilization of the singlet diradical, the spontaneous oxidation of its corresponding ring-closed compound at 298 K produced oxygenated products under atmospheric conditions. Apparently, the “stretch effect” induced by the macrocyclic structure plays a crucial role in extending the lifetime of localized singlet diradicals and increasing the reactivity of their corresponding σ-bonded compounds.",
    "bibtex": "@article{harada2018extremely,\n  title = {Extremely Long Lived Localized Singlet Diradicals in a Macrocyclic Structure: A Case Study on the Stretch Effect},\n  author = {Harada, Yuta and Wang, Zhe and Kumashiro, Shunsuke and Hatano, Sayaka and Abe, Manabu},\n  journal = {Chem. Eur. J.},\n  year = {2018},\n  volume = {24},\n  issue = {55},\n  pages = {14808--14815},\n  doi = {10.1002/chem.201803076}\n}"
  }
];
