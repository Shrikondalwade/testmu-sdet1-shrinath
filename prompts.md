# TestMu AI - Prompt Engineering Log

## AI Tools Used

- ChatGPT (GPT-5.5)
- Used for:
  - Designing and refining test case generation prompts
  - Improving functional, negative, security coverage
  - Structuring outputs into Gherkin format
  - Iterative prompt optimization for better LLM responses

---

# Module 1 - Login

## Prompt v1

Generate Playwright test cases for Login functionality.

### Output Observed
- Only covered valid login and invalid login scenarios

### Gaps Identified
- Missing security scenarios
- Missing session handling
- Missing edge cases

---

## Prompt v2 (Final)

Generate comprehensive functional and security test cases for the Login module of a web application.

Include:

Functional:
- Valid Login
- Invalid Credentials
- Empty Username
- Empty Password
- Forgot Password
- Session Expiry
- Logout
- Remember Me

Security:
- Brute force login attempts
- SQL Injection in username and password fields
- XSS input validation

Edge Cases:
- Browser refresh after login
- Session timeout handling

Output Format:
- Generate test cases in Gherkin format (Given/When/Then)

---

# Module 2 - Dashboard

## Prompt v1

Generate Dashboard test cases.

### Output Observed
- Only basic page load test cases generated

### Gaps Identified
- Missing widget validation
- Missing filters and sorting
- Missing role-based access scenarios

---

## Prompt v2 (Final)

Generate structured Gherkin test scenarios for a Dashboard module.

Include:

Functional:
- Widget loading
- KPI/data accuracy validation
- Refresh functionality
- Empty state handling

UI/UX:
- Responsive layout (mobile, tablet, desktop)
- UI consistency

Data Handling:
- Filter functionality
- Sorting behavior
- Data accuracy validation

Security:
- Role-based widget visibility

Performance:
- Page load performance validation

Output Format:
- Gherkin (Given/When/Then)

---

# Module 3 - REST API

## Prompt v1

Generate API test cases.

### Output Observed
- Only CRUD operations covered

### Gaps Identified
- Missing authentication scenarios
- Missing negative test cases
- Missing error handling coverage

---

## Prompt v2 (Final)

Generate Playwright API test scenarios for a REST API service.

Include:

Authentication:
- Valid token
- Invalid token
- Missing token
- Expired token

CRUD Operations:
- Create resource
- Read resource
- Update resource
- Delete resource

Negative Scenarios:
- Invalid payload
- Missing fields
- Invalid endpoint

Error Handling:
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found
- 500 Internal Server Error

Non-Functional:
- Response time validation
- Rate limiting behavior
- Schema validation

Output Format:
- Gherkin format (Given/When/Then)

---

# Key Takeaways

- Iterative prompting improved coverage significantly
- Structured prompts (Functional + Security + Edge + Performance) gave better results
- Gherkin format ensured automation-ready outputs
- Clear constraints improved consistency of LLM responses