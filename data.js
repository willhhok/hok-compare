// ── SPI Products ─────────────────────────────────────────────────────────────
const SPI_PRODUCTS = {
  clears: [
    {
      id: "spi-universal-clear",
      name: "Universal Clearcoat",
      category: "clears",
      specs: {
        "VOC":              "Sub 2.1 lbs/gal",
        "Mix Ratio":        "1:1 (clear:activator)",
        "Pot Life":         "2–3 hours at 75°F",
        "Buffing Window":   "Infinite",
        "Gun Tip":          "1.4mm",
        "Solids":           "Highest solids available",
        "Gloss Level":      "High gloss / flexible",
        "Bake Capable":     "Yes",
        "California Legal": "Yes (4100 series)",
        "Sizes Available":  "Gallons & Quarts",
        "Activators":       "4101–4103",
        "Best For":         "Full restorations, concours-level finishes",
      }
    },
    {
      id: "spi-euro-clear",
      name: "Euro Clearcoat 2.1 VOC",
      category: "clears",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "4:1 (clear:activator)",
        "Pot Life":         "2–3 hours at 75°F",
        "Buffing Window":   "10 days",
        "Gun Tip":          "1.4mm",
        "Solids":           "High medium solids",
        "Gloss Level":      "Factory OEM match",
        "Bake Capable":     "Yes",
        "California Legal": "Yes",
        "Sizes Available":  "Gallons only",
        "Activators":       "5101–5103",
        "Best For":         "Body shops, custom lowriders, mobile repair",
      }
    },
    {
      id: "spi-euro-2020",
      name: "Euro Clear 2020",
      category: "clears",
      specs: {
        "VOC":              "Standard (not CA)",
        "Mix Ratio":        "4:1:1 to 4:1:3",
        "Pot Life":         "2–3 hours at 75°F",
        "Buffing Window":   "10 days",
        "Gun Tip":          "1.4mm",
        "Solids":           "High medium solids",
        "Gloss Level":      "Factory OEM match",
        "Bake Capable":     "Yes",
        "California Legal": "No",
        "Sizes Available":  "Gallons only",
        "Activators":       "5001–5003",
        "Best For":         "Production shops outside CA",
      }
    },
    {
      id: "spi-production-clear",
      name: "Production Clear 2.1 VOC",
      category: "clears",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "4:1 (clear:activator)",
        "Pot Life":         "2–3 hours at 75°F",
        "Buffing Window":   "10 days",
        "Gun Tip":          "1.4mm",
        "Solids":           "Medium solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "Yes",
        "Sizes Available":  "Gallons & Quarts",
        "Activators":       "2101–2104",
        "Best For":         "Budget-friendly two-stage production work",
      }
    },
    {
      id: "spi-speed-clear",
      name: "Speed Clear 2.1 VOC",
      category: "clears",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "3:1 (clear:activator)",
        "Pot Life":         "30 minutes at 75°F",
        "Buffing Window":   "5 days",
        "Gun Tip":          "1.3–1.4mm",
        "Solids":           "Medium solids panel clear",
        "Gloss Level":      "High gloss, easy buff",
        "Bake Capable":     "Yes (130°F / 10 min)",
        "California Legal": "Yes",
        "Sizes Available":  "0.75 gallon only",
        "Activators":       "3101–3103",
        "Best For":         "Fast turnaround panel repairs",
      }
    },
  ],
  primers: [
    {
      id: "spi-epoxy-primer",
      name: "Epoxy Primer",
      category: "primers",
      specs: {
        "VOC":              "Sub 2.1 compliant",
        "Mix Ratio":        "1:1 (primer:activator)",
        "Pot Life":         "72–120 hours sealed",
        "Sand Time":        "12–16 hours",
        "Flash Time":       "30 min at 70°F",
        "Gun Tip":          "1.4–1.5mm",
        "Film Build":       "Thin sealer to full primer",
        "Colors":           "Gray, White, Black, Sandstone, Olive Drab, Red Oxide",
        "Reducible":        "Yes, up to 50% as sealer",
        "Sizes Available":  "Gallons & Quarts",
        "Best For":         "Bare metal, aluminum, fiberglass — outstanding adhesion",
      }
    },
    {
      id: "spi-2k-primer",
      name: "2K Primer Standard",
      category: "primers",
      specs: {
        "VOC":              "Compliant",
        "Mix Ratio":        "4:1 (primer:activator)",
        "Pot Life":         "30–45 min at 75°F",
        "Sand Time":        "30–60 min",
        "Flash Time":       "15 min between coats",
        "Gun Tip":          "1.8–2.5mm",
        "Film Build":       "1.8–2.0 mils per coat",
        "Colors":           "Gray, Black",
        "Reducible":        "Yes, up to 25%",
        "Sizes Available":  "Gallons & Quarts",
        "Best For":         "Standard fill and block sanding",
      }
    },
    {
      id: "spi-2k-high-build",
      name: "2K Primer High Build",
      category: "primers",
      specs: {
        "VOC":              "Compliant",
        "Mix Ratio":        "4:1 (primer:activator)",
        "Pot Life":         "30–45 min at 75°F",
        "Sand Time":        "30–60 min",
        "Flash Time":       "15 min between coats",
        "Gun Tip":          "2.0–2.5mm",
        "Film Build":       "2.0–2.5 mils per coat",
        "Colors":           "Gray only",
        "Reducible":        "Yes, up to 25%",
        "Sizes Available":  "Gallons only",
        "Best For":         "Heavy surface correction, deep scratches",
      }
    },
    {
      id: "spi-turbo-primer",
      name: "Turbo 2K Primer",
      category: "primers",
      specs: {
        "VOC":              "Compliant",
        "Mix Ratio":        "4:1:1 or 4:1",
        "Pot Life":         "60 min at 70°F",
        "Sand Time":        "30–60 min",
        "Flash Time":       "15 min between coats",
        "Gun Tip":          "1.8–2.5mm",
        "Film Build":       "1.8–2.5 mils per coat",
        "Colors":           "Gray, Black, White",
        "Reducible":        "Yes",
        "Sizes Available":  "Gallons only",
        "Best For":         "Fast production with excellent build",
      }
    },
    {
      id: "spi-2k-sealer",
      name: "2K Sealer",
      category: "primers",
      specs: {
        "VOC":              "Compliant",
        "Mix Ratio":        "4:1:1 or 4:1:2 as sealer; 4:1 as primer",
        "Pot Life":         "~60 min",
        "Sand Time":        "15–30 min as sealer",
        "Flash Time":       "10 min",
        "Gun Tip":          "1.2–1.4mm",
        "Film Build":       "1 wet coat as sealer",
        "Colors":           "Gray, White, Black",
        "Reducible":        "Yes",
        "Sizes Available":  "Gallons & Quarts",
        "Best For":         "Sealing before basecoat, dual-purpose use",
      }
    },
  ]
};

// ── Competitor Products ───────────────────────────────────────────────────────
const COMPETITOR_PRODUCTS = {
  clears: [
    // PPG
    {
      id: "ppg-deltron-dc3000",
      brand: "PPG",
      name: "Deltron DC3000 Clearcoat",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "4:1:1 (clear:hardener:reducer)",
        "Pot Life":         "45–60 min at 70°F",
        "Buffing Window":   "48 hours",
        "Gun Tip":          "1.3–1.4mm",
        "Solids":           "Medium solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "Yes",
        "Sizes Available":  "Quarts only",
        "Best For":         "General production refinish",
      }
    },
    {
      id: "ppg-concept-hs",
      brand: "PPG",
      name: "Concept HS Clearcoat",
      specs: {
        "VOC":              "3.5 lbs/gal",
        "Mix Ratio":        "3:1 (clear:hardener)",
        "Pot Life":         "30–45 min at 70°F",
        "Buffing Window":   "24 hours",
        "Gun Tip":          "1.4mm",
        "Solids":           "High solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "No",
        "Sizes Available":  "Quarts & Gallons",
        "Best For":         "OEM-style production",
      }
    },
    // Sherwin-Williams / Finish 1st / Martin Senour
    {
      id: "sw-ultra7000",
      brand: "Sherwin-Williams",
      name: "Ultra 7000 Clearcoat",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "4:1 (clear:hardener)",
        "Pot Life":         "30–45 min at 72°F",
        "Buffing Window":   "24 hours",
        "Gun Tip":          "1.3–1.4mm",
        "Solids":           "Medium solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "Yes",
        "Sizes Available":  "Quarts",
        "Best For":         "Everyday shop production clears",
      }
    },
    // Axalta / Cromax / Spies Hecker
    {
      id: "axalta-chromapremier",
      brand: "Axalta (Cromax)",
      name: "ChromaPremier Pro Clearcoat",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "4:1 (clear:hardener)",
        "Pot Life":         "45 min at 70°F",
        "Buffing Window":   "24 hours",
        "Gun Tip":          "1.3–1.4mm",
        "Solids":           "Medium solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "Yes",
        "Sizes Available":  "Quarts",
        "Best For":         "Production collision repair",
      }
    },
    {
      id: "axalta-spies-hs",
      brand: "Axalta (Spies Hecker)",
      name: "Permacron CC 8030 HS Clear",
      specs: {
        "VOC":              "3.2 lbs/gal",
        "Mix Ratio":        "3:1 (clear:hardener)",
        "Pot Life":         "30 min at 68°F",
        "Buffing Window":   "16 hours",
        "Gun Tip":          "1.3–1.5mm",
        "Solids":           "High solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "No",
        "Sizes Available":  "Liters",
        "Best For":         "European OEM refinish",
      }
    },
    // BASF / Glasurit / R-M
    {
      id: "basf-glasurit-923-240",
      brand: "BASF (Glasurit)",
      name: "923-240 HS Clearcoat",
      specs: {
        "VOC":              "2.8 lbs/gal",
        "Mix Ratio":        "3:1:0.5",
        "Pot Life":         "45 min at 68°F",
        "Buffing Window":   "24 hours",
        "Gun Tip":          "1.3–1.4mm",
        "Solids":           "High solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "No",
        "Sizes Available":  "Liters",
        "Best For":         "Luxury / premium OEM refinish",
      }
    },
    // Standox
    {
      id: "standox-standocryl",
      brand: "Standox",
      name: "Standocryl HS Clearcoat K9600",
      specs: {
        "VOC":              "3.0 lbs/gal",
        "Mix Ratio":        "3:1 (clear:hardener)",
        "Pot Life":         "45 min at 68°F",
        "Buffing Window":   "24 hours",
        "Gun Tip":          "1.4mm",
        "Solids":           "High solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "No",
        "Sizes Available":  "Liters",
        "Best For":         "European refinish market",
      }
    },
    // House of Kolor
    {
      id: "hok-uk01",
      brand: "House of Kolor",
      name: "UK01 Kosmic Klear",
      specs: {
        "VOC":              "4.2 lbs/gal",
        "Mix Ratio":        "1:1 (clear:hardener)",
        "Pot Life":         "2 hours at 70°F",
        "Buffing Window":   "24 hours",
        "Gun Tip":          "1.4–1.5mm",
        "Solids":           "Medium solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "No",
        "Sizes Available":  "Quarts & Gallons",
        "Best For":         "Custom paint / show cars",
      }
    },
    // Matrix
    {
      id: "matrix-msc",
      brand: "Matrix",
      name: "MSC Super Build Clear",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "4:1 (clear:hardener)",
        "Pot Life":         "45 min at 70°F",
        "Buffing Window":   "24 hours",
        "Gun Tip":          "1.4mm",
        "Solids":           "Medium solids",
        "Gloss Level":      "High gloss",
        "Bake Capable":     "Yes",
        "California Legal": "Yes",
        "Sizes Available":  "Gallons",
        "Best For":         "Value production clear",
      }
    },
  ],
  primers: [
    // PPG
    {
      id: "ppg-dplf-epoxy",
      brand: "PPG",
      name: "DP Epoxy Primer (DPLF)",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "1:1 (primer:catalyst)",
        "Pot Life":         "4 hours at 70°F",
        "Sand Time":        "24 hours",
        "Flash Time":       "30 min at 70°F",
        "Gun Tip":          "1.4–1.6mm",
        "Film Build":       "1.5–2.0 mils per coat",
        "Colors":           "Gray, Green",
        "Reducible":        "Yes",
        "Sizes Available":  "Quarts & Gallons",
        "Best For":         "Direct-to-metal adhesion",
      }
    },
    {
      id: "ppg-kp2cf",
      brand: "PPG",
      name: "KP2CF High Build Primer",
      specs: {
        "VOC":              "3.5 lbs/gal",
        "Mix Ratio":        "4:1:1",
        "Pot Life":         "45 min at 70°F",
        "Sand Time":        "1–2 hours",
        "Flash Time":       "20 min",
        "Gun Tip":          "1.8–2.0mm",
        "Film Build":       "2.0–3.0 mils per coat",
        "Colors":           "Gray",
        "Reducible":        "Yes, up to 20%",
        "Sizes Available":  "Gallons",
        "Best For":         "Heavy build production",
      }
    },
    // Sherwin-Williams
    {
      id: "sw-p60g2",
      brand: "Sherwin-Williams",
      name: "P60G2 Epoxy Primer",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "1:1 (primer:catalyst)",
        "Pot Life":         "4 hours at 70°F",
        "Sand Time":        "20 hours",
        "Flash Time":       "30 min at 72°F",
        "Gun Tip":          "1.4–1.5mm",
        "Film Build":       "1.5–2.0 mils",
        "Colors":           "Gray",
        "Reducible":        "Yes",
        "Sizes Available":  "Quarts",
        "Best For":         "Corrosion protection on bare metal",
      }
    },
    // Axalta
    {
      id: "axalta-chromapremier-primer",
      brand: "Axalta (Cromax)",
      name: "ChromaPremier 2.1 VOC Primer",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "4:1 (primer:hardener)",
        "Pot Life":         "45 min at 70°F",
        "Sand Time":        "1 hour",
        "Flash Time":       "20 min",
        "Gun Tip":          "1.8–2.0mm",
        "Film Build":       "1.8–2.2 mils per coat",
        "Colors":           "Gray, White",
        "Reducible":        "Yes, up to 15%",
        "Sizes Available":  "Gallons",
        "Best For":         "Standard collision production primer",
      }
    },
    // BASF
    {
      id: "basf-glasurit-285",
      brand: "BASF (Glasurit)",
      name: "Glasurit 285-55 HS Primer",
      specs: {
        "VOC":              "3.2 lbs/gal",
        "Mix Ratio":        "3:1:1",
        "Pot Life":         "30 min at 68°F",
        "Sand Time":        "1.5 hours",
        "Flash Time":       "20 min",
        "Gun Tip":          "1.8–2.0mm",
        "Film Build":       "2.0–2.5 mils per coat",
        "Colors":           "Gray",
        "Reducible":        "Yes",
        "Sizes Available":  "Liters",
        "Best For":         "Premium European production",
      }
    },
    // House of Kolor
    {
      id: "hok-kp2cf",
      brand: "House of Kolor",
      name: "KP-2CF Kosmic Primer Surfacer",
      specs: {
        "VOC":              "4.8 lbs/gal",
        "Mix Ratio":        "4:1:1 (primer:catalyst:reducer)",
        "Pot Life":         "2 hours at 70°F",
        "Sand Time":        "2–4 hours",
        "Flash Time":       "30 min",
        "Gun Tip":          "1.8–2.0mm",
        "Film Build":       "2.0–3.0 mils",
        "Colors":           "Gray",
        "Reducible":        "Yes",
        "Sizes Available":  "Quarts & Gallons",
        "Best For":         "Custom paint builds",
      }
    },
    // Matrix
    {
      id: "matrix-me-primer",
      brand: "Matrix",
      name: "ME-3 Epoxy Primer",
      specs: {
        "VOC":              "2.1 lbs/gal",
        "Mix Ratio":        "1:1",
        "Pot Life":         "4 hours at 70°F",
        "Sand Time":        "18–24 hours",
        "Flash Time":       "30 min",
        "Gun Tip":          "1.4–1.6mm",
        "Film Build":       "1.5–2.0 mils",
        "Colors":           "Gray, Black",
        "Reducible":        "Yes",
        "Sizes Available":  "Gallons",
        "Best For":         "Value-tier direct to metal",
      }
    },
  ]
};

// Spec rows and which direction is "better" (higher or lower)
const SPEC_META = {
  clears: [
    { key: "VOC",              label: "VOC",                   better: "lower",   note: "Lower = more eco-friendly & shop compliant" },
    { key: "Mix Ratio",        label: "Mix Ratio",             better: "neutral" },
    { key: "Pot Life",         label: "Pot Life",              better: "higher",  note: "Longer = more working time" },
    { key: "Buffing Window",   label: "Buffing Window",        better: "higher",  note: "Longer = more flexibility" },
    { key: "Gun Tip",          label: "Recommended Gun Tip",   better: "neutral" },
    { key: "Solids",           label: "Solids Level",          better: "neutral" },
    { key: "Gloss Level",      label: "Gloss Level",           better: "neutral" },
    { key: "Bake Capable",     label: "Bake Capable",          better: "neutral" },
    { key: "California Legal", label: "California Legal",      better: "neutral" },
    { key: "Sizes Available",  label: "Sizes Available",       better: "neutral" },
    { key: "Best For",         label: "Best Used For",         better: "neutral" },
  ],
  primers: [
    { key: "VOC",              label: "VOC",                   better: "lower" },
    { key: "Mix Ratio",        label: "Mix Ratio",             better: "neutral" },
    { key: "Pot Life",         label: "Pot Life",              better: "higher" },
    { key: "Sand Time",        label: "Sand Time",             better: "lower",   note: "Shorter = faster throughput" },
    { key: "Flash Time",       label: "Flash Time",            better: "lower" },
    { key: "Gun Tip",          label: "Recommended Gun Tip",   better: "neutral" },
    { key: "Film Build",       label: "Film Build per Coat",   better: "neutral" },
    { key: "Colors",           label: "Colors Available",      better: "higher",  note: "More options = more flexibility" },
    { key: "Reducible",        label: "Reducible",             better: "neutral" },
    { key: "Sizes Available",  label: "Sizes Available",       better: "neutral" },
    { key: "Best For",         label: "Best Used For",         better: "neutral" },
  ]
};
