class PromptBuilder {

    buildTestCasePrompt(moduleName) {

        return `
You are a Senior QA Automation Engineer.

Generate comprehensive regression test cases for the ${moduleName} module.

Return ONLY valid JSON.

Format:

[
  {
    "id": 1,
    "title": "",
    "priority": "",
    "steps": [],
    "expectedResult": ""
  }
]

Cover:

- Positive
- Negative
- Boundary
- Security
- Session
- Validation
- UI
- API (if applicable)

Do not return markdown.
`;

    }

    buildFailurePrompt(failure) {

        return `
You are a Senior SDET.

Analyze the following Playwright test failure.

Test Name:
${failure.testName}

Error:
${failure.error}

Stack Trace:
${failure.stackTrace}

Screenshot:
${failure.screenshot}

Provide ONLY JSON.

{
   "rootCause":"",
   "confidence":"",
   "fix":"",
   "betterLocator":"",
   "recommendation":""
}
`;

    }

}

module.exports = new PromptBuilder();