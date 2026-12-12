/* ==========================================================================
   data/presentations.js — every conference talk and poster, yours and your
   students'. Shown on presentations.html (Publications ▸ presentations).

   One entry per presentation:
     { date: "YYYY-MM-DD", scope: "international" | "domestic", presenter: "Zhe Wang",
       authors: `…`, type: "Oral" | "Poster" | "Invited", title: `…`, meeting: `…`,
       place: "…", award: "…" },

     scope       "international" (国際学会) or "domestic" (国内学会) — shown as a tag
                 after the title
     presenter   the person who gave the talk — the only name that is highlighted
     authors     optional: the full author list, written as in the program
                 (HTML such as <sup>*</sup> is fine). The presenter's name inside
                 it is highlighted. Without "authors", only the presenter is shown.
     award       optional, shown with 🏆

   ⚠️  The entries below are EXAMPLES (example: true) — replace them with real ones.
   • Order does not matter — sorted by date, newest first.
   • Write text between backticks ` … ` so quotes and apostrophes need no escaping.
   • Comma after every entry except the last one.
   ========================================================================== */
window.PRESENTATIONS = [

  { date: "2024-08-12", scope: "international", presenter: "Zhe Wang", type: "Poster", example: false,
    authors: `Zhe Wang, Shu I. Takagi, Aiko Fukazawa`,
    title: `Exploring Electronic Structure of Multi-Electron Reduced Species of Oligo(pentafulvalene)s Bearing a 1D Fragment of C<sub>60</sub>`, meeting: `20th International Symposium on Novel Aromatic Compounds (ISNA-20)`, place: "Toronto, Canada" },
  { date: "2024-03-20", scope: "domestic", presenter: "Zhe Wang", type: "Oral", example: false,
    authors: `Zhe Wang, Shu I. Takagi, Aiko Fukazawa`,
    title: `Synthesis and Characterization of Multi-Electron Reduced Species of Oligo(pentafulvalene)s Bearing a 1D Fragment of C<sub>60</sub>`, meeting: `The 104th CSJ Annual Meeting`, place: "Chiba" },
  { date: "2022-07-14", scope: "international", presenter: "Zhe Wang", type: "Poster", example: false,
    authors: `Zhe Wang, Yuta Harada, Sayaka Hatano, Manabu Abe`,
    title: `Long-lived Localized Singlet Diradicaloids with Carbon–Carbon π-Single Bonding (C–π–C) in Macrocyclic Structures`, meeting: `25th IUPAC Conference on Physical Organic Chemistry (ICPOC25)`, place: "Hiroshima, Japan" },
  { date: "2020-09-11", scope: "domestic", presenter: "Zhe Wang", type: "Poster", example: false,
    authors: `Zhe Wang, Manabu Abe`,
    title: `Long-lived Localized Diradicals Using Stretch Effect Induced by Macrocyclic Structure`, meeting: `Annual Meeting on Photochemistry 2020`, place: "Online" },
  { date: "2019-09-27", scope: "domestic", presenter: "Zhe Wang", type: "Oral", example: false,
    authors: `Zhe Wang, Manabu Abe`,
    title: `Longer Lifetime of Cyclopentane-1,3-diyl Diradicals Using Stretch Effect Induced by Macrocyclic Structure`, meeting: `The 30th Symposium on Physical Organic Chemistry`, place: "Osaka" },
  { date: "2019-03-17", scope: "domestic", presenter: "Zhe Wang", type: "Oral", example: false,
    authors: `Zhe Wang, Manabu Abe`,
    title: `Long-lived Cyclopentane-1,3-diyl Diradicals Using Stretch Effect Induced by Macrocyclic Structures`, meeting: `The 99th CSJ Annual Meeting`, place: "Kobe" }
];
