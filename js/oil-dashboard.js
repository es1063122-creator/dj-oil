let oilRawData = [];
let oilChart = null;

async function loadOilCsv() {
  const res = await fetch("data/regional_oil_price_final.csv");
  const text = await res.text();

  const rows = text.trim().split("\n").map(row => row.split(","));
  const headers = rows[0].map(h => h.trim());

  oilRawData = rows.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = (row[i] || "").trim();
    });

    return {
      날짜: obj["날짜"],
      지역: obj["지역"],
      경유: Number(obj["경유"] || 0),
      휘발유: Number(obj["휘발유"] || 0),
      고급휘발유: Number(obj["고급휘발유"] || 0),
      등유: Number(obj["등유"] || 0)
    };
  });

  initOilDashboard();
}

function initOilDashboard() {
  const regionSelect = document.getElementById("regionSelect");
  const fuelSelect = document.getElementById("fuelSelect");

  const regions = [...new Set(oilRawData.map(d => d.지역))].sort();
  regionSelect.innerHTML = regions.map(r => `<option value="${r}">${r}</option>`).join("");

  regionSelect.value = "서울";

  regionSelect.addEventListener("change", updateOilDashboard);
  fuelSelect.addEventListener("change", updateOilDashboard);

  updateOilDashboard();
}

function updateOilDashboard() {
  const region = document.getElementById("regionSelect").value;
  const fuel = document.getElementById("fuelSelect").value;

  const filtered = oilRawData
    .filter(d => d.지역 === region)
    .sort((a, b) => a.날짜.localeCompare(b.날짜));

  if (!filtered.length) return;

  const labels = filtered.map(d => d.날짜);
  const values = filtered.map(d => d[fuel]);

  const latest = values[values.length - 1] || 0;
  const prev = values.length > 1 ? values[values.length - 2] : 0;
  const diff = latest - prev;
  const avg = values.reduce((a, b) => a + b, 0) / values.length;

  document.getElementById("latestPrice").textContent = `${latest.toFixed(1)}원`;
  document.getElementById("priceDiff").textContent =
    `${diff >= 0 ? "+" : ""}${diff.toFixed(1)}원`;
  document.getElementById("avgPrice").textContent = `${avg.toFixed(1)}원`;

  renderOilChart(labels, values, region, fuel);
  renderOilTable(filtered);
}

function renderOilChart(labels, values, region, fuel) {
  const ctx = document.getElementById("regionalOilChart").getContext("2d");

  if (oilChart) {
    oilChart.destroy();
  }

  oilChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: `${region} ${fuel}`,
        data: values,
        borderWidth: 3,
        tension: 0.25,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true
        }
      },
      scales: {
        y: {
          beginAtZero: false
        }
      }
    }
  });

  document.querySelector(".oil-chart-wrap").style.height = "360px";
}

function renderOilTable(filtered) {
  const tbody = document.querySelector("#oilTable tbody");

  tbody.innerHTML = filtered
    .slice()
    .reverse()
    .map(d => `
      <tr>
        <td>${d.날짜}</td>
        <td>${d.지역}</td>
        <td>${d.경유.toFixed(1)}</td>
        <td>${d.휘발유.toFixed(1)}</td>
        <td>${d.고급휘발유.toFixed(1)}</td>
        <td>${d.등유.toFixed(1)}</td>
      </tr>
    `)
    .join("");
}

document.addEventListener("DOMContentLoaded", loadOilCsv);