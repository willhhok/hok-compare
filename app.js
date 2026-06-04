// ── State ─────────────────────────────────────────────────────────────────────
let currentCategory = "clears";

// ── DOM refs ──────────────────────────────────────────────────────────────────
const brandSelect      = document.getElementById("brand-select");
const competitorSelect = document.getElementById("competitor-select");
const spiSelect        = document.getElementById("spi-select");
const compSection      = document.getElementById("comparison-section");
const emptyState       = document.getElementById("empty-state");
const compareBody      = document.getElementById("compare-body");
const spiProductName   = document.getElementById("spi-product-name");
const compProductName  = document.getElementById("comp-product-name");
const compBrandName    = document.getElementById("comp-brand-name");
const spiWinsBanner    = document.getElementById("spi-wins-banner");
const navBtns          = document.querySelectorAll(".nav-btn");

// ── Init ──────────────────────────────────────────────────────────────────────
function init() {
  navBtns.forEach(btn => btn.addEventListener("click", () => {
    currentCategory = btn.dataset.category;
    navBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    resetSelectors();
    populateBrands();
    populateSPI();
    hideComparison();
  }));

  brandSelect.addEventListener("change", () => {
    populateCompetitorProducts();
    tryCompare();
  });

  competitorSelect.addEventListener("change", tryCompare);
  spiSelect.addEventListener("change", tryCompare);

  populateBrands();
  populateSPI();
}

// ── Populate selectors ────────────────────────────────────────────────────────
function populateBrands() {
  brandSelect.innerHTML = '<option value="">— Select Brand —</option>';
  const brands = [...new Set(
    COMPETITOR_PRODUCTS[currentCategory].map(p => p.brand)
  )].sort();
  brands.forEach(b => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    brandSelect.appendChild(opt);
  });
}

function populateCompetitorProducts() {
  const brand = brandSelect.value;
  competitorSelect.innerHTML = '<option value="">— Select Product —</option>';

  if (!brand) {
    competitorSelect.disabled = true;
    return;
  }

  const products = COMPETITOR_PRODUCTS[currentCategory].filter(p => p.brand === brand);
  products.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    competitorSelect.appendChild(opt);
  });

  competitorSelect.disabled = false;
}

function populateSPI() {
  spiSelect.innerHTML = '<option value="">— Select SPI Product —</option>';
  SPI_PRODUCTS[currentCategory].forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    spiSelect.appendChild(opt);
  });
}

// ── Compare ───────────────────────────────────────────────────────────────────
function tryCompare() {
  const compId = competitorSelect.value;
  const spiId  = spiSelect.value;

  if (!compId || !spiId) {
    hideComparison();
    return;
  }

  const compProduct = COMPETITOR_PRODUCTS[currentCategory].find(p => p.id === compId);
  const spiProduct  = SPI_PRODUCTS[currentCategory].find(p => p.id === spiId);

  if (!compProduct || !spiProduct) return;

  renderComparison(spiProduct, compProduct);
}

function renderComparison(spi, comp) {
  spiProductName.textContent = spi.name;
  compProductName.textContent = comp.name;
  compBrandName.textContent = comp.brand;

  const specRows = SPEC_META[currentCategory];
  let spiWins = 0;

  compareBody.innerHTML = specRows.map(meta => {
    const spiVal  = spi.specs[meta.key]  || "—";
    const compVal = comp.specs[meta.key] || "—";
    const win     = determineWinner(spiVal, compVal, meta.better);

    if (win === "spi") spiWins++;

    const rowClass = win === "spi" ? "spi-win" : "neutral";
    const winIcon  = win === "spi" ? '<span class="win-icon">✓</span>' : "";

    return `
      <div class="compare-row ${rowClass}">
        <div class="row-label">${meta.label}</div>
        <div class="row-spi">${winIcon}${spiVal}</div>
        <div class="row-comp">${compVal}</div>
      </div>
    `;
  }).join("");

  // Wins banner
  const total = specRows.filter(s => s.better !== "neutral").length;
  spiWinsBanner.textContent = `SPI ${spi.name} wins ${spiWins} out of ${total} comparable specs vs ${comp.brand} ${comp.name}`;

  compSection.style.display = "block";
  emptyState.style.display  = "none";

  compSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ── Winner logic ──────────────────────────────────────────────────────────────
function determineWinner(spiVal, compVal, better) {
  if (better === "neutral") return "neutral";

  // Extract leading numeric value for comparison
  const spiNum  = parseFloat(spiVal);
  const compNum = parseFloat(compVal);

  // Special cases: "Infinite" buffing window
  if (spiVal.toLowerCase().includes("infinite")) return "spi";
  if (compVal.toLowerCase().includes("infinite") && !spiVal.toLowerCase().includes("infinite")) return "comp";

  // "Yes" vs "No" — for booleans where Yes is better
  if (spiVal === "Yes" && compVal === "No") return "spi";
  if (compVal === "Yes" && spiVal === "No") return "neutral"; // don't flag comp as winner

  // Time comparison first (e.g. "2–3 hours" vs "30 min" vs "10 days")
  const spiMins = parseTimeToMins(spiVal);
  const compMins = parseTimeToMins(compVal);
  if (spiMins !== null && compMins !== null) {
    if (better === "lower") return spiMins < compMins ? "spi" : (spiMins > compMins ? "comp" : "neutral");
    if (better === "higher") return spiMins > compMins ? "spi" : (spiMins < compMins ? "comp" : "neutral");
  }

  // Pure numeric comparison (only when no time units present)
  const isTimeLike = v => /hour|min|day/i.test(v);
  if (!isNaN(spiNum) && !isNaN(compNum) && !isTimeLike(spiVal) && !isTimeLike(compVal)) {
    if (better === "lower") return spiNum < compNum ? "spi" : (spiNum > compNum ? "comp" : "neutral");
    if (better === "higher") return spiNum > compNum ? "spi" : (spiNum < compNum ? "comp" : "neutral");
  }

  return "neutral";
}

function parseTimeToMins(val) {
  if (!val) return null;
  const lower = val.toLowerCase();
  // Extract the HIGHER bound of a range (e.g. "2–3 hours" → 3, "48 hours" → 48)
  const daysMatch  = lower.match(/(?:[\d.]+\s*[–-]\s*)?([\d.]+)\s*day/);
  const hoursMatch = lower.match(/(?:[\d.]+\s*[–-]\s*)?([\d.]+)\s*hour/);
  const minsMatch  = lower.match(/(?:[\d.]+\s*[–-]\s*)?([\d.]+)\s*min/);
  if (daysMatch)  return parseFloat(daysMatch[1])  * 1440;
  if (hoursMatch) return parseFloat(hoursMatch[1]) * 60;
  if (minsMatch)  return parseFloat(minsMatch[1]);
  // "Infinite"
  if (lower.includes("infinite")) return Infinity;
  return null;
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function resetSelectors() {
  brandSelect.value = "";
  competitorSelect.innerHTML = '<option value="">— Select Product —</option>';
  competitorSelect.disabled = true;
  spiSelect.value = "";
}

function hideComparison() {
  compSection.style.display = "none";
  emptyState.style.display  = "block";
}

// ── Start ─────────────────────────────────────────────────────────────────────
init();
