const OpenAI = require("openai");
require("dotenv").config();

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

function mockTestCases(moduleName) {

    const base = {
        Login: [
            "Verify valid login",
            "Verify invalid login",
            "Verify empty username validation",
            "Verify empty password validation",
            "Verify session timeout"
        ],
        Dashboard: [
            "Verify dashboard load",
            "Verify widgets visibility",
            "Verify navigation menu",
            "Verify logout",
            "Verify UI responsiveness"
        ],
        "REST API": [
            "Verify GET API",
            "Verify POST API",
            "Verify PUT API",
            "Verify DELETE API",
            "Verify schema validation"
        ]
    };

    return {
        source: "mock-ai",
        module: moduleName,
        testCases: base[moduleName] || []
    };
}

async function generateAI(moduleName, prompt) {

    try {

        const response = await client.chat.completions.create({
            model: "gpt-4.1-mini",
            messages: [
                {
                    role: "system",
                    content: "You are a Senior QA Automation Engineer."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.3
        });

        return {
            source: "openai",
            output: response.choices[0].message.content
        };

    } catch (error) {

        console.log(`[AI ENGINE] OpenAI unavailable → using local generator`);
        
        return mockTestCases(moduleName);
    }
}

module.exports = { generateAI };