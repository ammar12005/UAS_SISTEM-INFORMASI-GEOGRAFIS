// ============================================
// DATA PMR KABUPATEN BATANG - MODERN CHART
// ============================================

// Data 2023
const data2023 = {
    kecamatan: ['Wonotunggal', 'Bandar', 'Blado', 'Reban', 'Bawang', 'Tersono', 'Gringsing', 
               'Limpung', 'Banyuputih', 'Subah', 'Pecalungan', 'Tulis', 'Kandeman', 'Batang', 'Warungasem'],
    pembina: [11, 21, 14, 8, 16, 11, 17, 21, 10, 26, 6, 10, 11, 48, 15],
    mula: [180, 290, 190, 210, 301, 199, 247, 316, 193, 276, 119, 225, 181, 675, 284],
    madya: [32, 137, 100, 0, 37, 19, 64, 175, 89, 433, 22, 50, 25, 318, 118],
    wira: [63, 199, 156, 0, 248, 56, 38, 343, 143, 330, 0, 0, 153, 424, 82],
    total: [286, 647, 460, 218, 602, 285, 366, 855, 435, 1065, 147, 285, 370, 1465, 499]
};

// Data 2024
const data2024 = {
    kecamatan: ['Wonotunggal', 'Bandar', 'Blado', 'Reban', 'Bawang', 'Tersono', 'Gringsing', 
               'Limpung', 'Banyuputih', 'Subah', 'Pecalungan', 'Tulis', 'Kandeman', 'Batang', 'Warungasem'],
    pembina: [8, 18, 12, 9, 15, 10, 13, 17, 8, 20, 6, 10, 8, 32, 14],
    mula: [754, 1237, 924, 920, 1109, 937, 1160, 1229, 856, 1179, 821, 672, 498, 1472, 1193],
    madya: [64, 212, 120, 49, 105, 41, 98, 226, 95, 441, 120, 90, 32, 427, 153],
    wira: [85, 193, 96, 0, 217, 45, 68, 298, 110, 360, 0, 0, 151, 532, 101],
    total: [911, 1660, 1152, 978, 1446, 1033, 1339, 1770, 1069, 2000, 947, 772, 689, 2463, 1461]
};

let currentChart = null;
let currentYear = 2023;
let currentChartType = 'total';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    switchYear(2023);
});

// Switch Year
function switchYear(year) {
    currentYear = year;
    
    // Update buttons
    document.querySelectorAll('.year-toggle-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn${year}`).classList.add('active');
    
    // Show/hide analysis
    document.getElementById('analysisCompare').style.display = 'none';
    document.getElementById('analysis2023').style.display = year === 2023 ? 'block' : 'none';
    document.getElementById('analysis2024').style.display = year === 2024 ? 'block' : 'none';
    
    updateStats(year);
    updateTopPerformers(year);
    changeChart(currentChartType);
}

// Show Comparison
function showComparison() {
    document.querySelectorAll('.year-toggle-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('btnCompare').classList.add('active');
    
    document.getElementById('analysis2023').style.display = 'none';
    document.getElementById('analysis2024').style.display = 'none';
    document.getElementById('analysisCompare').style.display = 'block';
    
    updateComparisonStats();
    changeChart('growth');
}

// Update Stats
function updateStats(year) {
    const data = year === 2023 ? data2023 : data2024;
    const totalAnggota = data.total.reduce((a, b) => a + b, 0);
    const totalPembina = data.pembina.reduce((a, b) => a + b, 0);
    const totalMula = data.mula.reduce((a, b) => a + b, 0);
    const totalMadya = data.madya.reduce((a, b) => a + b, 0);
    const totalWira = data.wira.reduce((a, b) => a + b, 0);
    
    const statsHTML = `
        <div class="stat-box purple">
            <div class="stat-number">${totalAnggota.toLocaleString()}</div>
            <div class="stat-label">Total Anggota PMR</div>
        </div>
        <div class="stat-box green">
            <div class="stat-number">${totalPembina}</div>
            <div class="stat-label">Total Pembina</div>
        </div>
        <div class="stat-box orange">
            <div class="stat-number">${totalMula.toLocaleString()}</div>
            <div class="stat-label">PMR Mula</div>
        </div>
        <div class="stat-box blue">
            <div class="stat-number">${totalMadya.toLocaleString()}</div>
            <div class="stat-label">PMR Madya</div>
        </div>
        <div class="stat-box red">
            <div class="stat-number">${totalWira.toLocaleString()}</div>
            <div class="stat-label">PMR Wira</div>
        </div>
    `;
    
    document.getElementById('statsSidebar').innerHTML = statsHTML;
}

// Update Comparison Stats
function updateComparisonStats() {
    const total2023 = data2023.total.reduce((a, b) => a + b, 0);
    const total2024 = data2024.total.reduce((a, b) => a + b, 0);
    const growth = ((total2024 - total2023) / total2023 * 100).toFixed(1);
    
    const pembina2023 = data2023.pembina.reduce((a, b) => a + b, 0);
    const pembina2024 = data2024.pembina.reduce((a, b) => a + b, 0);
    
    const statsHTML = `
        <div class="stat-box purple">
            <div class="stat-number">${total2024.toLocaleString()}</div>
            <div class="stat-label">Total 2024</div>
            <div class="stat-change">+${growth}%</div>
        </div>
        <div class="stat-box green">
            <div class="stat-number">${(total2024 - total2023).toLocaleString()}</div>
            <div class="stat-label">Pertambahan</div>
        </div>
        <div class="stat-box orange">
            <div class="stat-number">${pembina2024}</div>
            <div class="stat-label">Pembina 2024</div>
        </div>
        <div class="stat-box red">
            <div class="stat-number">1:${Math.round(total2024 / pembina2024)}</div>
            <div class="stat-label">Rasio</div>
        </div>
    `;
    
    document.getElementById('statsSidebar').innerHTML = statsHTML;
}

// Update Top Performers
function updateTopPerformers(year) {
    const data = year === 2023 ? data2023 : data2024;
    
    const kecamatanData = data.kecamatan.map((kec, i) => ({
        nama: kec,
        total: data.total[i],
        pembina: data.pembina[i],
        mula: data.mula[i],
        madya: data.madya[i],
        wira: data.wira[i]
    }));
    
    kecamatanData.sort((a, b) => b.total - a.total);
    const top5 = kecamatanData.slice(0, 5);
    
    const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
    const classes = ['gold', 'silver', 'bronze', '', ''];
    
    const html = top5.map((k, i) => `
        <div class="top-card ${classes[i]}">
            <div class="top-rank">${medals[i]}</div>
            <div class="top-name">${k.nama}</div>
            <div class="top-total">${k.total.toLocaleString()} anggota</div>
            <div class="top-detail">Pembina: ${k.pembina} | Mula: ${k.mula} | Madya: ${k.madya} | Wira: ${k.wira}</div>
        </div>
    `).join('');
    
    document.getElementById('topGrid').innerHTML = html;
}

// Change Chart
function changeChart(type) {
    currentChartType = type;
    
    document.querySelectorAll('.chart-type-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-chart="${type}"]`).classList.add('active');
    
    if (currentChart) currentChart.destroy();
    
    const ctx = document.getElementById('mainChart').getContext('2d');
    const data = currentYear === 2023 ? data2023 : data2024;
    
    let config = {};
    
    switch(type) {
        case 'total':
            config = {
                type: 'bar',
                data: {
                    labels: data.kecamatan,
                    datasets: [{
                        label: 'Total Anggota',
                        data: data.total,
                        backgroundColor: 'rgba(102, 126, 234, 0.8)',
                        borderColor: 'rgba(102, 126, 234, 1)',
                        borderWidth: 2
                    }]
                },
                options: getChartOptions()
            };
            break;
            
        case 'kategori':
            config = {
                type: 'bar',
                data: {
                    labels: data.kecamatan,
                    datasets: [
                        {
                            label: 'Mula',
                            data: data.mula,
                            backgroundColor: 'rgba(56, 239, 125, 0.8)'
                        },
                        {
                            label: 'Madya',
                            data: data.madya,
                            backgroundColor: 'rgba(102, 126, 234, 0.8)'
                        },
                        {
                            label: 'Wira',
                            data: data.wira,
                            backgroundColor: 'rgba(235, 51, 73, 0.8)'
                        }
                    ]
                },
                options: getChartOptions(true)
            };
            break;
            
        case 'pembina':
            config = {
                type: 'bar',
                data: {
                    labels: data.kecamatan,
                    datasets: [
                        {
                            label: 'Pembina',
                            data: data.pembina,
                            backgroundColor: 'rgba(242, 153, 74, 0.8)',
                            yAxisID: 'y'
                        },
                        {
                            label: 'Anggota',
                            data: data.total,
                            backgroundColor: 'rgba(102, 126, 234, 0.8)',
                            yAxisID: 'y1'
                        }
                    ]
                },
                options: getDualAxisOptions()
            };
            break;
            
        case 'growth':
            const growth = data2023.kecamatan.map((k, i) => {
                return ((data2024.total[i] - data2023.total[i]) / data2023.total[i] * 100).toFixed(1);
            });
            
            config = {
                type: 'bar',
                data: {
                    labels: data2023.kecamatan,
                    datasets: [{
                        label: 'Pertumbuhan (%)',
                        data: growth,
                        backgroundColor: growth.map(g => 
                            parseFloat(g) >= 0 ? 'rgba(56, 239, 125, 0.8)' : 'rgba(235, 51, 73, 0.8)'
                        )
                    }]
                },
                options: getChartOptions()
            };
            break;
    }
    
    currentChart = new Chart(ctx, config);
}

// Chart Options
function getChartOptions(stacked = false) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                display: true,
                labels: { font: { size: 13, weight: '600' } }
            }
        },
        scales: {
            x: { 
                stacked: stacked,
                ticks: { 
                    font: { size: 11 },
                    maxRotation: 45,
                    minRotation: 45
                }
            },
            y: { 
                stacked: stacked,
                beginAtZero: true,
                ticks: { font: { size: 12 } }
            }
        }
    };
}

// Dual Axis Options
function getDualAxisOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                display: true,
                labels: { font: { size: 13, weight: '600' } }
            }
        },
        scales: {
            y: {
                type: 'linear',
                position: 'left',
                title: { display: true, text: 'Pembina' }
            },
            y1: {
                type: 'linear',
                position: 'right',
                title: { display: true, text: 'Anggota' },
                grid: { drawOnChartArea: false }
            },
            x: {
                ticks: { 
                    font: { size: 11 },
                    maxRotation: 45,
                    minRotation: 45
                }
            }
        }
    };
}