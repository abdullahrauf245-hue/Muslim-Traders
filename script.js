const priceData = [
  {
    brand: "Dunhill Light",
    category: "Cigarretes",
    unitRate: null,
    rate: 28930,
    wsFiler: 28302,
    wsNonFiler: 28865
  },
  {
    brand: "Dunhill Switch",
    category: "Cigarretes",
    unitRate: null,
    rate: 31060,
    wsFiler: 30396,
    wsNonFiler: 31000
  },
  {
    brand: "Benson & Hedges",
    category: "Cigarretes",
    unitRate: null,
    rate: 13750,
    wsFiler: 13432,
    wsNonFiler: 13700
  },
  {
    brand: "Gold Leaf Classic",
    category: "Cigarretes",
    unitRate: null,
    rate: 24490,
    wsFiler: 23957,
    wsNonFiler: 24435
  },
  {
    brand: "Dunhill Special",
    category: "Cigarretes",
    unitRate: null,
    rate: 28990,
    wsFiler: 28321,
    wsNonFiler: 28865
  },
  {
    brand: "Capstan by Pall Mall Official",
    category: "Cigarretes",
    unitRate: null,
    rate: 12049,
    wsFiler: 11295,
    wsNonFiler: 11520
  },
  {
    brand: "Capstan Filter",
    category: "Cigarretes",
    unitRate: null,
    rate: 12040,
    wsFiler: 11752,
    wsNonFiler: 11986
  },
  {
    brand: "John Player",
    category: "Cigarretes",
    unitRate: null,
    rate: 12024.85,
    wsFiler: 11742,
    wsNonFiler: 11976
  },
  {
    brand: "Gold Flake Rothmans",
    category: "Cigarretes",
    unitRate: null,
    rate: 12049,
    wsFiler: 11295,
    wsNonFiler: 11520
  },
  {
    brand: "Embassy Filter",
    category: "Cigarretes",
    unitRate: null,
    rate: 12049,
    wsFiler: 11295,
    wsNonFiler: 11520
  },
  {
    brand: "Capstan International",
    category: "Cigarretes",
    unitRate: null,
    rate: 9250.1,
    wsFiler: 9045,
    wsNonFiler: 9225
  },
  {
    brand: "Capstan by Pall Mall Official Elite",
    category: "Cigarretes",
    unitRate: null,
    rate: 12598,
    wsFiler: 11765,
    wsNonFiler: 11999
  },
  {
    brand: "Capstan Select",
    category: "Cigarretes",
    unitRate: null,
    rate: 8000,
    wsFiler: null,
    wsNonFiler: null
  },
  {
    brand: "Lucky Strike Berry",
    category: "Cigarretes",
    unitRate: null,
    rate: 11200.2,
    wsFiler: null,
    wsNonFiler: null
  },
  {
    brand: "Lucky Strike Mint",
    category: "Cigarretes",
    unitRate: null,
    rate: 11200.2,
    wsFiler: null,
    wsNonFiler: null
  },
  {
    brand: "Velo Strawberry Ice 10 MG",
    category: "Velo",
    unitRate: 231.34,
    rate: 12049,
    wsFiler: 11295,
    wsNonFiler: 11520
  },
  {
    brand: "Velo Tropical Ice 10 MG",
    category: "Velo",
    unitRate: 231.34,
    rate: 12049,
    wsFiler: 11295,
    wsNonFiler: 11520
  },
  {
    brand: "Purple Grape 10 MG",
    category: "Velo",
    unitRate: 231.34,
    rate: 9250.1,
    wsFiler: 9045,
    wsNonFiler: 9225
  },
  {
    brand: "Purple Grape 6 MG Nano",
    category: "Velo",
    unitRate: 183.52,
    rate: 12598,
    wsFiler: 11765,
    wsNonFiler: 11999
  },
  {
    brand: "Frosty Lemon 10 MG",
    category: "Velo",
    unitRate: 231.34,
    rate: 8000,
    wsFiler: null,
    wsNonFiler: null
  },
  {
    brand: "Mango Flame 14 MG",
    category: "Velo",
    unitRate: 260.13,
    rate: 11200.2,
    wsFiler: null,
    wsNonFiler: null
  },
  {
    brand: "Polar Mint 17 MG",
    category: "Velo",
    unitRate: 279,
    rate: 11200.2,
    wsFiler: null,
    wsNonFiler: null
  },
  {
    brand: "Purple Grape 17 MG",
    category: "Velo",
    unitRate: 279,
    rate: null,
    wsFiler: null,
    wsNonFiler: null
  }
];

const sheetMeta = {
  updatedOn: "16 Apr 2026",
  unlabeledReferenceValue: 170
};

const tableBody = document.getElementById("priceTableBody");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const summaryCards = document.getElementById("summaryCards");
const sheetMetaNote = document.getElementById("sheetMetaNote");

function formatValue(value) {
  if (value === null || value === undefined) {
    return "n/a";
  }

  return new Intl.NumberFormat("en-PK", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2
  }).format(value);
}

function getFilteredRows() {
  const term = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  return priceData.filter((row) => {
    const categoryMatches = selectedCategory === "all" || row.category === selectedCategory;
    const brandMatches = row.brand.toLowerCase().includes(term);
    return categoryMatches && brandMatches;
  });
}

function renderTable(rows) {
  tableBody.innerHTML = "";

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.brand}</td>
      <td>${row.category}</td>
      <td>${formatValue(row.unitRate)}</td>
      <td>${formatValue(row.rate)}</td>
      <td>${formatValue(row.wsFiler)}</td>
      <td>${formatValue(row.wsNonFiler)}</td>
    `;
    tableBody.appendChild(tr);
  });

  if (rows.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = '<td colspan="6">No brands match this filter.</td>';
    tableBody.appendChild(tr);
  }
}

function renderSummary(rows) {
  const hasRate = rows.filter((row) => typeof row.rate === "number");
  const hasUnitRate = rows.filter((row) => typeof row.unitRate === "number");

  let highest = null;
  let lowest = null;

  if (hasRate.length > 0) {
    highest = hasRate.reduce((max, row) => (row.rate > max.rate ? row : max));
    lowest = hasRate.reduce((min, row) => (row.rate < min.rate ? row : min));
  }

  const averageUnit =
    hasUnitRate.length > 0
      ? hasUnitRate.reduce((sum, row) => sum + row.unitRate, 0) / hasUnitRate.length
      : null;

  summaryCards.innerHTML = `
    <article class="summary-card">
      <h3>Visible SKUs</h3>
      <p>${rows.length}</p>
    </article>
    <article class="summary-card">
      <h3>Average Unit Rate</h3>
      <p>${formatValue(averageUnit)}</p>
    </article>
    <article class="summary-card">
      <h3>Highest Rate</h3>
      <p>${highest ? `${highest.brand} (${formatValue(highest.rate)})` : "n/a"}</p>
    </article>
    <article class="summary-card">
      <h3>Lowest Rate</h3>
      <p>${lowest ? `${lowest.brand} (${formatValue(lowest.rate)})` : "n/a"}</p>
    </article>
  `;
}

function render() {
  const rows = getFilteredRows();
  renderTable(rows);
  renderSummary(rows);
  sheetMetaNote.textContent = `Sheet updated: ${sheetMeta.updatedOn}. Unlabeled sheet value captured: ${formatValue(sheetMeta.unlabeledReferenceValue)}.`;
}

searchInput.addEventListener("input", render);
categoryFilter.addEventListener("change", render);

render();
