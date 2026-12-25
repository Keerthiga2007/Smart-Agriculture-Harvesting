
// 1. SCATTER PLOT
new Chart(document.getElementById("scatterChart"), {
    type: "scatter",
    data: {
        datasets: [{
            label: "Crop Yield",
            data: [
                {x: 20, y: 15},
                {x: 22, y: 18},
                {x: 25, y: 22},
                {x: 28, y: 25},
                {x: 30, y: 30},
                {x: 32, y: 35}
            ],
            backgroundColor: "green"
        }]
    },
    options: {
        responsive: true,
        scales: {
            x: {title: {display: true, text: "Temperature (°C)"}},
            y: {title: {display: true, text: "Yield (tons)"}}
        }
    }
});


// 2. BAR CHART
new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: ["Rice", "Wheat", "Maize", "Sugarcane"],
        datasets: [{
            label: "Production (Tons)",
            data: [500, 350, 420, 600],
            backgroundColor: ["#2e8b57", "#66bb6a", "#a5d6a7", "#388e3c"]
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {beginAtZero: true}
        }
    }
});


// 3. BOX PLOT
new Chart(document.getElementById("boxChart"), {
    type: "boxplot",
    data: {
        labels: ["Field A", "Field B", "Field C"],
        datasets: [{
            label: "Temperature (°C)",
            data: [
                [22, 24, 26, 28, 30],
                [20, 23, 25, 27, 32],
                [24, 26, 28, 30, 33]
            ],
            backgroundColor: "#a5d6a7",
            borderColor: "#176b35"
        }]
    },
    options: {
        responsive: true
    }
});


// 4. HISTOGRAM
new Chart(document.getElementById("histogramChart"), {
    type: "bar",
    data: {
        labels: ["10-20", "20-30", "30-40", "40-50", "50-60", "60-70"],
        datasets: [{
            label: "Number of Soil Readings",
            data: [3, 5, 8, 12, 9, 6],
            backgroundColor: "#43a047"
        }]
    },
    options: {
        responsive: true,
        scales: {
            x: {title: {display: true, text: "Soil Moisture (%)"}},
            y: {beginAtZero: true, title: {display: true, text: "Frequency"}}
        }
    }
});


// 5. HEATMAP
const heatData = [];

const values = [
    [30, 40, 50, 60],
    [45, 55, 65, 75],
    [35, 50, 70, 80],
    [25, 45, 60, 90]
];

values.forEach((row, y) => {
    row.forEach((value, x) => {
        heatData.push({x: x + 1, y: y + 1, v: value});
    });
});

new Chart(document.getElementById("heatmapChart"), {
    type: "matrix",
    data: {
        datasets: [{
            label: "Soil Moisture",
            data: heatData,
            width: ({chart}) => chart.chartArea
                ? chart.chartArea.width / 4 - 2 : 30,
            height: ({chart}) => chart.chartArea
                ? chart.chartArea.height / 4 - 2 : 30,
            backgroundColor: (ctx) => {
                const v = ctx.dataset.data[ctx.dataIndex].v;
                return v < 40 ? "#ffcc80" :
                       v < 60 ? "#fff176" :
                       v < 80 ? "#81c784" : "#2e7d32";
            }
        }]
    },
    options: {
        responsive: true,
        plugins: {
            tooltip: {
                callbacks: {
                    label: (ctx) => "Moisture: " + ctx.raw.v + "%"
                }
            }
        },
        scales: {
            x: {
                type: "linear",
                min: 0.5,
                max: 4.5,
                ticks: {stepSize: 1},
                title: {display: true, text: "Field Column"}
            },
            y: {
                type: "linear",
                min: 0.5,
                max: 4.5,
                reverse: true,
                ticks: {stepSize: 1},
                title: {display: true, text: "Field Row"}
            }
        }
    }
});


// 6. LINE CHART
new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: ["Monday", "Tuesday", "Wednesday", "Thursday",
                 "Friday", "Saturday", "Sunday"],
        datasets: [{
            label: "Rainfall (mm)",
            data: [10, 15, 8, 20, 25, 12, 18],
            borderColor: "#2196f3",
            backgroundColor: "#90caf9",
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {beginAtZero: true}
        }
    }
});


// 7. MAP
const map = L.map("farmMap").setView([11.3410, 77.7172], 9);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const farms = [
    [11.3410, 77.7172, "Erode Farm"],
    [11.1085, 77.3411, "Tiruppur Farm"],
    [11.6643, 78.1460, "Salem Farm"]
];

farms.forEach(farm => {
    L.marker([farm[0], farm[1]])
        .addTo(map)
        .bindPopup(farm[2]);
});


// 8. PIE CHART
new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
        labels: ["Rice", "Wheat", "Maize", "Sugarcane"],
        datasets: [{
            data: [35, 20, 25, 20],
            backgroundColor: [
                "#2e7d32",
                "#81c784",
                "#ffca28",
                "#66bb6a"
            ]
        }]
    },
    options: {
        responsive: true
    }
});

