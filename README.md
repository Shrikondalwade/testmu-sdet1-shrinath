# 🚀 TestMu AI SDET-1 Assessment

## Candidate

**Shrinath Nabhaji Kondalwade**

---

# 📌 Project Overview

This project is developed as part of the **TestMu AI SDET-1 Talent Assessment**.

The objective is to demonstrate how AI can reduce manual regression testing effort through AI-generated test cases and AI-assisted failure analysis integrated into a Playwright automation framework.

## ✅ Key Features

- Playwright UI Automation
- REST API Automation
- Cross-Browser Testing (Chromium, Firefox & WebKit)
- Page Object Model (POM)
- Data-Driven Testing
- Prompt Engineering
- AI Test Case Generation
- OpenAI LLM Integration
- Local Mock AI Fallback
- AI Failure Collector
- AI Failure Explainer
- Agent-Based Failure Analysis Workflow
- HTML Reporting
- Screenshot, Trace & Video Capture
- Execution Logging

---

# 🏗️ Solution Architecture

```text
                          +----------------------+
                          |  Prompt Engineering  |
                          | (prompts.md/*.txt)   |
                          +----------+-----------+
                                     |
                                     v
                          +----------------------+
                          |      OpenAI API      |
                          |      (LLM Call)      |
                          +----------+-----------+
                                     |
                       (Fallback if API unavailable)
                                     |
                                     v
                          +----------------------+
                          |   Local Mock AI      |
                          +----------+-----------+
                                     |
                                     v
                  Generated Test Cases (JSON / Gherkin)
                                     |
                                     v
+--------------------------------------------------------------+
|                Playwright Automation Framework               |
|                                                              |
| Login Tests | Dashboard Tests | REST API Tests               |
+-------------------------+------------------------------------+
                          |
                          | Test Execution
                          v
                +---------------------------+
                |   Failure Collector       |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |     Prompt Builder        |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |  AI Failure Explainer     |
                +-------------+-------------+
                              |
             +----------------+----------------+
             |                                 |
             v                                 v
 reports/llm-output                 Playwright HTML Report
   (JSON Output)                 Screenshot / Trace / Video
```

---

# 🤖 AI Workflow

## Test Case Generation

```text
Prompt Files
      │
      ▼
OpenAI API
      │
      ├────────────► Success
      │                  │
      ▼                  ▼
Mock AI Fallback    Generated Test Cases
```

---

## Failure Analysis Workflow

```text
Playwright Test Failure
          │
          ▼
Failure Collector
          │
          ▼
Prompt Builder
          │
          ▼
OpenAI API
          │
          ├────────────► Available
          │                 │
          ▼                 ▼
Mock AI Fallback      AI Explanation
          │
          ▼
reports/llm-output
          │
          ▼
Playwright HTML Report Attachment
```

---

# ⚙️ Technology Stack

- JavaScript
- Node.js
- Playwright
- OpenAI API
- Winston Logger
- dotenv
- JSON

---

# 📁 Project Structure

```text
testmu-sdet1-shrinath/
│
├── ai/
│   └── testCaseGenerator.js
│
├── ai-agents/
│   └── flakyTestAgent.js
│
├── pages/
│
├── tests/
│
├── data/
│
├── utils/
│
├── llm/
│   ├── failureCollector.js
│   ├── failureExplainer.js
│   └── promptBuilder.js
│
├── prompts/
│
├── generated-testcases/
│
├── reports/
│   ├── html/
│   ├── screenshots/
│   ├── traces/
│   ├── videos/
│   └── llm-output/
│
├── hooks/
│
├── README.md
├── prompts.md
└── ai-usage-log.md
```

---

# ⚙️ Setup

## Clone Repository

```bash
git clone https://github.com/<your-github>/testmu-sdet1-shrinath.git
```

## Install Dependencies

```bash
npm install
```

## Install Browsers

```bash
npx playwright install
```

## Configure Environment

Create a `.env` file.

```text
OPENAI_API_KEY=your_openai_api_key
BASE_URL=https://opensource-demo.orangehrmlive.com
API_BASE_URL=https://jsonplaceholder.typicode.com
```

---

# ▶️ Execute Tests

Run all tests

```bash
npx playwright test
```

Run Login tests

```bash
npx playwright test tests/login.spec.js
```

Run Dashboard tests

```bash
npx playwright test tests/dashboard.spec.js
```

Run REST API tests

```bash
npx playwright test tests/api.spec.js
```

Generate AI Test Cases

```bash
npm run generate:testcases
```

Open HTML Report

```bash
npx playwright show-report reports/html
```

---

# 🌐 Cross Browser Execution

The framework supports:

- Chromium
- Firefox
- WebKit

Tests execute automatically across all configured browsers.

---

# 🤖 AI Test Case Generation

The framework uses prompt engineering to generate regression test cases for:

- Login Module
- Dashboard Module
- REST API Module

Generated outputs are stored under:

```text
generated-testcases/
```

If the OpenAI API is unavailable or quota is exceeded, the framework automatically switches to the Local Mock AI generator to ensure uninterrupted execution.

---

# 🧠 AI Failure Explainer

This project implements **Option A – Failure Explainer**.

When a Playwright test fails, the framework automatically:

1. Collects failure details
2. Captures page/API state
3. Builds an AI prompt
4. Sends the request to the OpenAI API
5. Falls back to Local Mock AI if required
6. Generates an AI explanation
7. Saves the result in `reports/llm-output`
8. Attaches the AI analysis to the Playwright HTML Report

Each AI report contains:

- Root Cause
- Failure Summary
- Possible Reason
- Suggested Fix
- Bug Classification
- Confidence Score

---

# 📝 Prompt Engineering

Prompt engineering was performed iteratively for:

- Login Module
- Dashboard Module
- REST API Module

All prompts are documented in:

```text
prompts.md
```

Prompt files:

```text
prompts/loginPrompt.txt
prompts/dashboardPrompt.txt
prompts/apiPrompt.txt
```

---

# 📊 Reports

Execution reports are generated under:

```text
reports/
```

Including:

- HTML Report
- Screenshots
- Videos
- Traces
- AI Failure Reports
- Logs

---

# 📈 Future Enhancements

Given additional time, the framework can be extended with:

- AI Self-Healing Locators
- AI Flaky Test Classification
- User Story to Test Case Generation
- GitHub Actions CI/CD
- Docker Execution
- Allure Reports
- Slack Notifications
- Microsoft Teams Notifications
- Jira Defect Creation using AI
- Visual Regression Testing
- Performance Monitoring

---

# 🤖 AI Tools Used

- ChatGPT (Prompt Engineering, Framework Design, Debugging)
- OpenAI API (LLM Integration)
- Local Mock AI (Fallback when OpenAI API is unavailable)

Detailed usage is documented in:

```text
ai-usage-log.md
```

---

# 👨‍💻 Author

**Shrinath Nabhaji Kondalwade**

Playwright Automation Engineer

TestMu AI SDET-1 Assessment