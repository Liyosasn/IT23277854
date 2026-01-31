# IT23277854 - Tamil Transliteration Testing Project

[![Playwright](https://img.shields.io/badge/Playwright-1.58.0-blue.svg)](https://playwright.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-CommonJS-green.svg)](https://nodejs.org/)

## Project Overview

This project is a comprehensive end-to-end test suite for validating the Tamil transliteration functionality on the website [https://tamil.changathi.com/](https://tamil.changathi.com/). It uses Playwright to automate browser testing and ensure the accurate conversion of English text (Tanglish) into Tamil script.

The test suite covers positive scenarios, edge cases, and UI validation to guarantee the reliability of the transliteration service.

## Table of Contents

- [Installation](#installation)
- [Project Structure](#project-structure)
- [Technologies and Tools](#technologies-and-tools)
- [Test Files](#test-files)
- [Running Tests](#running-tests)
- [Test Configuration](#test-configuration)
- [Key Features Tested](#key-features-tested)
- [Code Patterns](#code-patterns)
- [Contributing](#contributing)
- [License](#license)

## Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Setup Steps

1. **Clone or download the project** to your local machine
2. **Navigate to the project directory**:
   ```bash
   cd IT23277854
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Install Playwright browsers**:
   ```bash
   npx playwright install
   ```

## Project Structure

```
IT23277854/
├── package.json                 # Project metadata and dependencies
├── playwright.config.js         # Playwright configuration
├── README.md                    # Project documentation
├── tests/                       # Test files directory
│   ├── Positive.spec.js         # Positive test scenarios
│   ├── Nagative.spec.js         # Edge case tests (typo: should be Negative)
│   └── UI.spec.js               # UI validation tests
├── playwright-report/           # HTML test reports
│   └── index.html
└── test-results/                # Test execution results
```

## Technologies and Tools

### Core Technologies
- **Node.js**: Runtime environment (CommonJS modules)
- **JavaScript**: Primary programming language

### Testing Framework
- **Playwright**: End-to-end testing framework
  - Version: ^1.58.0
  - Chromium browser support
  - HTML reporting
  - Parallel execution
  - Trace collection on retries

### Development Dependencies
- **@playwright/test**: Core testing package
- **@types/node**: TypeScript definitions for Node.js (^25.1.0)

## Test Files

### 1. Positive.spec.js
Tests successful transliteration scenarios with 25 test cases covering various Tamil phrases and sentences. Validates that English input correctly converts to expected Tamil Unicode output.

### 2. Nagative.spec.js
Tests edge cases and potential failure scenarios with mixed input (English, emojis, special characters). Contains 10 test cases to ensure robustness.

### 3. UI.spec.js
User interface validation tests covering:
- Page loading and basic UI elements
- Textarea functionality and placeholder text
- Transliteration mode toggling (Ctrl+G)
- Reset/clear functionality

## Running Tests

### Run All Tests
```bash
npx playwright test
```

### Run Specific Test File
```bash
# Run UI tests
npx playwright test UI.spec.js

# Run positive tests
npx playwright test Positive.spec.js

# Run negative tests
npx playwright test Nagative.spec.js
```

### Run Tests in Headed Mode (with browser UI)
```bash
npx playwright test --headed
```

### Generate HTML Report
After running tests, view the report:
```bash
npx playwright show-report
```

### Debug Mode
```bash
npx playwright test --debug
```

## Test Configuration

### playwright.config.js
- **Test Directory**: `./tests`
- **Parallel Execution**: Enabled for faster runs
- **Browser**: Chromium (Desktop Chrome)
- **Retries**: 2 on CI, 0 locally
- **Reporter**: HTML format
- **Timeout**: Extended to 10 minutes per test for transliteration processing

### Test Execution Features
- **Color-coded Output**: Green for pass, red for fail
- **Unicode Validation**: Regex pattern `/[\u0B80-\u0BFF]/` for Tamil characters
- **Typing Simulation**: Word-by-word input with realistic delays
- **Mode Detection**: Automatic toggling of transliteration mode

## Key Features Tested

- ✅ **Transliteration Accuracy**: English to Tamil conversion
- ✅ **UI Responsiveness**: Textarea interactions and visual feedback
- ✅ **Real-time Processing**: Live conversion as text is typed
- ✅ **Unicode Compliance**: Proper Tamil script rendering
- ✅ **Keyboard Shortcuts**: Ctrl+G mode toggle functionality
- ✅ **Edge Case Handling**: Mixed input types and special characters
- ✅ **Reset Functionality**: Clear textarea and restart conversion

## Code Patterns

### Asynchronous Operations
```javascript
await page.goto('https://tamil.changathi.com/');
await textarea.type(text, { delay: 250 });
```

### Helper Functions
```javascript
async function typeWithSpaces(textarea, sentence) {
  const words = sentence.split(' ');
  for (const word of words) {
    await textarea.type(word + ' ', { delay: 250 });
  }
}
```

### Validation Logic
```javascript
const hasTamil = /[\u0B80-\u0BFF]/.test(value);
if (output.includes(expected)) {
  console.log(colors.green(`✅ PASSED`));
}
```

### ANSI Color Output
```javascript
const colors = {
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  red: (text) => `\x1b[31m${text}\x1b[0m`,
};
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add test cases or improve existing ones
4. Run tests to ensure no regressions
5. Submit a pull request

### Adding New Test Cases
- Follow the existing pattern in test files
- Include both input and expected Tamil output
- Use descriptive test names
- Add appropriate timeouts for long inputs

## License

ISC License - See package.json for details.

---

**Note**: This project is designed for educational and testing purposes to validate the functionality of the Tamil transliteration service at https://tamil.changathi.com/.</content>
<parameter name="filePath">c:\Users\LiyosanSaravanamuthu\Downloads\IT23277854\README.md