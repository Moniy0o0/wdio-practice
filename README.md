# WebDriver Automation Practice

## About This Project

This is a personal project created to learn and practice test automation using WebdriverIO.

The main goal is to improve my skills in JavaScript, TypeScript, browser automation, and writing automated test scenarios.

This project is a work in progress, and new test scenarios and features will be added gradually.


## Technologies Used
- WebdriverIO: Browser automation and test execution
- JavaScript / TypeScript: Programming languages
- Cucumber: Behavior-driven development (BDD)
- Gherkin: Writing readable test scenarios
- Chai: Assertions
- Google Chrome: Browser for test execution

## Test Scenarios

### DuckDuckGo Search Test

This test verifies the basic DuckDuckGo search workflow:

1. Open DuckDuckGo.
2. Enter a search term.
3. Click on the first search result.
4. Verify the browser URL.


### SauceDemo Login Test

This test verifies the login functionality using different user accounts.

The test covers two scenarios:

1. Standard User: Verify that a valid user can log in successfully and access the Products page.
2. Locked Out User: Verify that a locked-out user cannot log in and receives an error message.

This test uses Cucumber Scenario Outline to execute the same login scenario with different test data.


## 🗂️ Project Structure
```text
wdio-practice/
│
├── test/
│   └── features/
│       └── ...
│
├── wdio.conf.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## ⚙️Installation

### Clone the repository
```bash
git clone https://github.com/Moniy0o0/wdio-practice.git
```

### Navigate to the project directory

```bash
cd wdio-practice
 ```

### Install dependencies

```bash
npm install
 ```
 
### Running Tests

To run the tests, use:
```bash
npm run wdio
 ```

## Project Status

This project is currently under development.

New automated tests and scenarios will be added as I continue learning and practicing WebdriverIO.

## Author

Created by 
[Moniy0o0](https://github.com/Moniy0o0)
