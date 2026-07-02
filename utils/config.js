require('dotenv').config();

const config = {

    app: {

        baseURL: process.env.BASE_URL,

        username: process.env.USERNAME || "Admin",

        password: process.env.PASSWORD || "admin123"

    },

    api: {

        baseURL: process.env.API_BASE_URL,

        timeout: 30000

    },

    ai: {

        apiKey: process.env.OPENAI_API_KEY,

        model: process.env.OPENAI_MODEL || "gpt-4.1-mini"

    },

    browser: {

        headless: process.env.HEADLESS === "true",

        viewport: {

            width: 1440,

            height: 900

        }

    },

    report: {

        llmOutputFolder: "reports/llm-output",

        screenshotFolder: "reports/screenshots",

        traceFolder: "reports/traces",

        videoFolder: "reports/videos"

    }

};

module.exports = config;