# AI Usage Log

## Project

**TestMu AI SDET-1 Talent Assessment**

Candidate: **Shrinath Nabhaji Kondalwade**

---

## AI Tool Used

**ChatGPT (GPT-5.5)**

Purpose:
- Framework design
- Playwright automation
- Prompt engineering
- Failure explainer implementation
- Documentation
- Gherkin generation

---

## AI Usage Details

| Task | AI Tool | Purpose | Output |
|------|---------|---------|--------|
| Project Structure | ChatGPT | Designed scalable Playwright folder structure | Modular framework layout |
| package.json | ChatGPT | Generated dependencies and scripts | Playwright project configuration |
| Playwright Config | ChatGPT | Generated Playwright configuration | playwright.config.js |
| Page Object Model | ChatGPT | Created reusable page objects | LoginPage.js, DashboardPage.js |
| UI Automation | ChatGPT | Generated Login and Dashboard tests | Playwright test scripts |
| API Automation | ChatGPT | Generated CRUD API tests | api.spec.js |
| Utility Classes | ChatGPT | Generated reusable helper classes | config.js, helper.js, logger.js |
| Prompt Engineering | ChatGPT | Refined prompts for Login, Dashboard and API modules | prompts.md and prompt files |
| AI Generated Test Cases | ChatGPT | Generated Gherkin feature files | login.feature, dashboard.feature, api.feature |
| LLM Integration | ChatGPT | Implemented OpenAI integration | openaiClient.js |
| Failure Explainer | ChatGPT | Generated AI failure analysis workflow | failureExplainer.js |
| Failure Collector | ChatGPT | Connected failed Playwright tests to LLM | failureCollector.js |
| Global Teardown | ChatGPT | Summarized AI reports after execution | globalTeardown.js |
| README | ChatGPT | Created project documentation | README.md |
| AI Usage Log | ChatGPT | Documented AI usage | ai-usage-log.md |

---

## Prompt Engineering Process

### Login

**Initial Result**

- Covered only positive login and invalid credentials.

**Prompt Improvement**

Added:
- Forgot Password
- Session Expiry
- Brute Force Lockout
- SQL Injection
- XSS
- Boundary Conditions

---

### Dashboard

**Initial Result**

Generated only widget validation.

**Prompt Improvement**

Added:
- Responsive Layout
- Filters
- Sorting
- Permissions
- Performance
- Empty State
- Error Handling

---

### REST API

**Initial Result**

Generated CRUD scenarios only.

**Prompt Improvement**

Added:
- Authentication
- Authorization
- Schema Validation
- Rate Limiting
- Response Time
- HTTP Error Codes
- Invalid Payload
- Security Testing

---

## AI Assisted Decisions

The assignment allowed either:

- Option A – Failure Explainer
- Option B – Flaky Test Classifier

I selected **Option A – Failure Explainer** because it provides immediate debugging assistance after every failed Playwright execution by sending failure details to an LLM and generating a plain-English explanation with suggested fixes.

---

## Future AI Enhancements

Given additional time, I would extend the framework with:

- Self-healing locators using AI
- Flaky test classification over multiple executions
- Automatic test generation from user stories
- Jira defect creation using AI
- Visual regression analysis
- Risk-based test prioritization
- CI/CD integration with AI-generated execution summaries