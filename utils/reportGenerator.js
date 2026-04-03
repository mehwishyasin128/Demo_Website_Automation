const fs = require('fs');
const path = require('path');

class ReportGenerator {
  constructor() {
    this.timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    this.reportDir = path.join('playwright-report', `report-${this.timestamp}`);
    this.ensureDirectoryExists(this.reportDir);
  }

  ensureDirectoryExists(dir) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  generateDashboard(testResults) {
    const html = this.createHTMLTemplate(testResults);
    const dashboardPath = path.join(this.reportDir, 'dashboard.html');
    fs.writeFileSync(dashboardPath, html);
    return dashboardPath;
  }

  createHTMLTemplate(testResults) {
    const { total, passed, failed, skipped, duration } = testResults;
    const passRate = total > 0 ? ((passed / total) * 100).toFixed(1) : 0;

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Execution Report - ${new Date().toLocaleString()}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        .container { max-width: 1400px; margin: 0 auto; }
        .header { text-align: center; color: white; margin-bottom: 30px; }
        .header h1 { font-size: 2.5rem; margin-bottom: 10px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
        .summary-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .card {
            background: white;
            border-radius: 15px;
            padding: 25px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            transition: transform 0.3s ease;
        }
        .card:hover { transform: translateY(-5px); }
        .card-icon { font-size: 2.5rem; margin-bottom: 10px; }
        .card-value { font-size: 2.5rem; font-weight: bold; margin-bottom: 5px; }
        .card-label { color: #666; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }
        .card.total { border-top: 4px solid #3498db; }
        .card.passed { border-top: 4px solid #2ecc71; }
        .card.failed { border-top: 4px solid #e74c3c; }
        .card.skipped { border-top: 4px solid #f39c12; }
        .card.duration { border-top: 4px solid #9b59b6; }
        .card.total .card-value { color: #3498db; }
        .card.passed .card-value { color: #2ecc71; }
        .card.failed .card-value { color: #e74c3c; }
        .card.skipped .card-value { color: #f39c12; }
        .card.duration .card-value { color: #9b59b6; }
        .charts-section {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .chart-card {
            background: white;
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        .chart-card h3 { margin-bottom: 20px; color: #333; }
        .progress-ring { width: 150px; height: 150px; margin: 0 auto; }
        .progress-ring-circle {
            transition: stroke-dashoffset 0.5s ease;
            transform: rotate(-90deg);
            transform-origin: 50% 50%;
        }
        .progress-text { font-size: 2rem; font-weight: bold; fill: #333; }
        .details-section {
            background: white;
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        .details-section h3 { margin-bottom: 20px; color: #333; }
        .test-list { list-style: none; }
        .test-item {
            display: flex;
            align-items: center;
            padding: 15px;
            border-bottom: 1px solid #eee;
            transition: background 0.3s ease;
        }
        .test-item:hover { background: #f8f9fa; }
        .test-status { width: 12px; height: 12px; border-radius: 50%; margin-right: 15px; }
        .test-status.passed { background: #2ecc71; }
        .test-status.failed { background: #e74c3c; }
        .test-status.skipped { background: #f39c12; }
        .test-name { flex: 1; font-weight: 500; }
        .test-duration { color: #666; font-size: 0.9rem; }
        .footer { text-align: center; color: white; margin-top: 30px; opacity: 0.8; }
        .bar-chart {
            display: flex;
            align-items: flex-end;
            justify-content: center;
            height: 150px;
            gap: 20px;
            padding: 20px;
        }
        .bar { width: 60px; border-radius: 5px 5px 0 0; transition: height 0.5s ease; position: relative; }
        .bar.passed { background: linear-gradient(to top, #2ecc71, #27ae60); }
        .bar.failed { background: linear-gradient(to top, #e74c3c, #c0392b); }
        .bar.skipped { background: linear-gradient(to top, #f39c12, #e67e22); }
        .bar-label { position: absolute; bottom: -25px; left: 50%; transform: translateX(-50%); font-size: 0.8rem; color: #666; }
        .bar-value { position: absolute; top: -25px; left: 50%; transform: translateX(-50%); font-weight: bold; color: #333; }
        @media (max-width: 768px) { .charts-section { grid-template-columns: 1fr; } .header h1 { font-size: 1.8rem; } }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Test Execution Report</h1>
            <p>Generated on ${new Date().toLocaleString()}</p>
        </div>
        <div class="summary-cards">
            <div class="card total">
                <div class="card-icon">📊</div>
                <div class="card-value">${total}</div>
                <div class="card-label">Total Tests</div>
            </div>
            <div class="card passed">
                <div class="card-icon">✅</div>
                <div class="card-value">${passed}</div>
                <div class="card-label">Passed</div>
            </div>
            <div class="card failed">
                <div class="card-icon">❌</div>
                <div class="card-value">${failed}</div>
                <div class="card-label">Failed</div>
            </div>
            <div class="card skipped">
                <div class="card-icon">⏭️</div>
                <div class="card-value">${skipped}</div>
                <div class="card-label">Skipped</div>
            </div>
            <div class="card duration">
                <div class="card-icon">⏱️</div>
                <div class="card-value">${duration}s</div>
                <div class="card-label">Duration</div>
            </div>
        </div>
        <div class="charts-section">
            <div class="chart-card">
                <h3>Success Rate</h3>
                <svg class="progress-ring" viewBox="0 0 150 150">
                    <circle cx="75" cy="75" r="65" fill="none" stroke="#ecf0f1" stroke-width="12"/>
                    <circle cx="75" cy="75" r="65" fill="none" stroke="#2ecc71" stroke-width="12"
                            stroke-dasharray="408.4" stroke-dashoffset="${408.4 - (408.4 * passRate / 100)}"
                            class="progress-ring-circle"/>
                    <text x="75" y="85" text-anchor="middle" class="progress-text">${passRate}%</text>
                </svg>
            </div>
            <div class="chart-card">
                <h3>Test Results Distribution</h3>
                <div class="bar-chart">
                    <div class="bar passed" style="height: ${passed > 0 ? (passed / total * 100) : 0}%">
                        <span class="bar-value">${passed}</span>
                        <span class="bar-label">Passed</span>
                    </div>
                    <div class="bar failed" style="height: ${failed > 0 ? (failed / total * 100) : 0}%">
                        <span class="bar-value">${failed}</span>
                        <span class="bar-label">Failed</span>
                    </div>
                    <div class="bar skipped" style="height: ${skipped > 0 ? (skipped / total * 100) : 0}%">
                        <span class="bar-value">${skipped}</span>
                        <span class="bar-label">Skipped</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="details-section">
            <h3>Test Details</h3>
            <ul class="test-list" id="testList">
                ${this.generateTestListHTML(testResults.tests)}
            </ul>
        </div>
        <div class="footer">
            <p>Playwright Test Automation Framework</p>
        </div>
    </div>
</body>
</html>`;
  }

  generateTestListHTML(tests) {
    if (!tests || tests.length === 0) {
      return '<li class="test-item"><span class="test-name">No test details available</span></li>';
    }
    return tests.map(test => `
        <li class="test-item">
            <div class="test-status ${test.status}"></div>
            <span class="test-name">${test.name}</span>
            <span class="test-duration">${test.duration || 'N/A'}</span>
        </li>
    `).join('');
  }

  saveJsonReport(testResults) {
    const jsonPath = path.join(this.reportDir, 'results.json');
    fs.writeFileSync(jsonPath, JSON.stringify(testResults, null, 2));
    return jsonPath;
  }
}

module.exports = { ReportGenerator };
