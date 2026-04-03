const { ReportGenerator } = require('./reportGenerator');

class CustomReporter {
  constructor() {
    this.reportGenerator = new ReportGenerator();
    this.testResults = {
      total: 0,
      passed: 0,
      failed: 0,
      skipped: 0,
      duration: 0,
      tests: [],
      startTime: null,
      endTime: null
    };
  }

  onBegin(config, suite) {
    this.testResults.startTime = new Date();
    console.log('\n🚀 Starting test execution...\n');
  }

  onTestBegin(test) {
    console.log(`  ▶️  ${test.title}`);
  }

  onTestEnd(test, result) {
    this.testResults.total++;
    
    const testInfo = {
      name: test.title,
      status: result.status,
      duration: (result.duration / 1000).toFixed(2) + 's',
      error: result.error ? result.error.message : null
    };

    switch (result.status) {
      case 'passed':
        this.testResults.passed++;
        console.log(`    ✅ PASSED (${testInfo.duration})`);
        break;
      case 'failed':
        this.testResults.failed++;
        console.log(`    ❌ FAILED (${testInfo.duration})`);
        if (testInfo.error) {
          console.log(`       Error: ${testInfo.error}`);
        }
        break;
      case 'skipped':
        this.testResults.skipped++;
        console.log(`    ⏭️  SKIPPED`);
        break;
      case 'timedOut':
        this.testResults.failed++;
        console.log(`    ⏰ TIMEOUT`);
        break;
    }

    this.testResults.tests.push(testInfo);
  }

  onEnd(result) {
    this.testResults.endTime = new Date();
    this.testResults.duration = ((this.testResults.endTime - this.testResults.startTime) / 1000).toFixed(2);

    console.log('\n' + '='.repeat(60));
    console.log('📊 TEST EXECUTION SUMMARY');
    console.log('='.repeat(60));
    console.log(`Total Tests:  ${this.testResults.total}`);
    console.log(`✅ Passed:     ${this.testResults.passed}`);
    console.log(`❌ Failed:     ${this.testResults.failed}`);
    console.log(`⏭️  Skipped:    ${this.testResults.skipped}`);
    console.log(`⏱️  Duration:   ${this.testResults.duration}s`);
    console.log('='.repeat(60));

    const dashboardPath = this.reportGenerator.generateDashboard(this.testResults);
    const jsonPath = this.reportGenerator.saveJsonReport(this.testResults);

    console.log('\n📁 Reports Generated:');
    console.log(`   📊 Dashboard: ${dashboardPath}`);
    console.log(`   📄 JSON:      ${jsonPath}`);
    console.log(`\n🌟 Open dashboard: file://${dashboardPath.replace(/\\/g, '/')}\n`);
  }
}

module.exports = CustomReporter;
