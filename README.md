# Web Automation Testing Framework

A Playwright-based test automation framework for testing the ToolsQA Selenium Training page using the Page Object Model (POM) pattern.

## Features

- **Page Object Model** - Maintainable and reusable page objects
- **Multiple Test Suites** - Header, Hero, Enrollment Form, Curriculum, and Footer tests
- **Beautiful HTML Reports** - Dynamic dashboard with charts and test metrics
- **Screenshots & Videos** - Automatic capture on test failures
- **Parallel Execution** - Run tests in parallel for faster execution
- **Pure JavaScript** - No TypeScript compilation needed

## Project Structure

```
Web_Automation/
├── automation_scripts/     # Tests and Page Objects
│   ├── pages/              # Page Object Models
│   │   ├── BasePage.js
│   │   ├── HeaderSection.js
│   │   ├── HeroSection.js
│   │   ├── EnrollmentFormSection.js
│   │   ├── CurriculumSection.js
│   │   ├── FooterSection.js
│   │   ├── SeleniumTrainingPage.js
│   │   └── index.js
│   └── tests/              # Test files
│       ├── header.spec.js
│       ├── hero.spec.js
│       ├── enrollment-form.spec.js
│       ├── curriculum.spec.js
│       └── footer.spec.js
├── data/                   # Test data
│   └── enrollmentData.js
├── fixtures/               # Playwright fixtures
│   └── pageFixtures.js
├── utils/                  # Utilities
│   ├── reportGenerator.js
│   └── customReporter.js
├── playwright-report/      # Generated reports
├── playwright.config.js    # Playwright configuration
└── package.json
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Available Commands

### Run Tests

| Command | Description |
|---------|-------------|
| `npm run test` | Run all tests |
| `npm run test:headed` | Run all tests in headed mode (see browser) |
| `npm run test:ui` | Run tests with Playwright UI mode |
| `npm run test:debug` | Run tests in debug mode |

### Run Specific Test Suites

| Command | Description |
|---------|-------------|
| `npm run test:header` | Run header/navigation tests |
| `npm run test:hero` | Run hero section tests |
| `npm run test:enrollment` | Run enrollment form tests |
| `npm run test:curriculum` | Run curriculum section tests |
| `npm run test:footer` | Run footer tests |

### View Reports

| Command | Description |
|---------|-------------|
| `npm run report` | Show Playwright's native HTML report |
| `npm run report:latest` | Open the latest custom dashboard report |

## Test Reports

After each test run, reports are automatically generated in `playwright-report/report-{timestamp}/`:

- **dashboard.html** - Beautiful custom dashboard with charts and metrics
- **index.html** - Playwright's native HTML report
- **report.json** - JSON format test results

### Report Features:
- Summary cards with test counts
- Success rate visualization
- Test distribution bar chart
- Detailed test list with status indicators
- Test duration tracking

## Configuration

The framework is configured in `playwright.config.js`:

- **Base URL**: https://www.toolsqa.com
- **Browser**: Chromium (Chrome)
- **Parallel**: Enabled
- **Retries**: 2 in CI, 0 locally
- **Screenshots**: On failure
- **Videos**: Retained on failure
- **Trace**: On first retry

## Writing Tests

### Example Test Structure

```javascript
const { test, expect } = require('../fixtures/pageFixtures');

test.describe('Feature Name', () => {
  test('should do something', async ({ seleniumTrainingPage }) => {
    const { sectionName } = seleniumTrainingPage;
    
    // Perform actions
    await sectionName.someAction();
    
    // Assert results
    await expect(sectionName.element).toBeVisible();
  });
});
```

## Page Objects

Page objects are located in `automation_scripts/pages/` and follow the Page Object Model pattern:

- **BasePage.js** - Base class with common methods
- **SeleniumTrainingPage.js** - Main page combining all sections
- **HeaderSection.js** - Navigation header
- **HeroSection.js** - Hero/banner section
- **EnrollmentFormSection.js** - Registration form
- **CurriculumSection.js** - Course curriculum
- **FooterSection.js** - Page footer

## Test Data

Test data is stored in `data/enrollmentData.js`:

```javascript
const validEnrollmentData = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  mobile: '1234567890',
  country: 'India',
  city: 'Mumbai',
  message: 'I am interested in the Selenium training course.'
};
```

## CI/CD Integration

The framework is CI-ready with:
- Headless execution support
- JUnit XML report generation
- Exit codes for pass/fail status
- Configurable retries

## Troubleshooting

### Common Issues

1. **Browsers not installed**:
   ```bash
   npx playwright install
   ```

2. **Tests timing out**:
   - Increase timeout in `playwright.config.js`
   - Check network connectivity

3. **Reports not opening**:
   - Check `playwright-report/` directory exists
   - Open `dashboard.html` manually in browser

## License

ISC
