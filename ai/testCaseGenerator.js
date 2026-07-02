const fs = require("fs-extra");
const path = require("path");
const promptBuilder = require("./promptBuilder");
const { generateAI } = require("../utils/aiEngine");

const modules = [
    "Login",
    "Dashboard",
    "REST API"
];

async function generateTestCases(moduleName) {

    console.log(`\nGenerating test cases for ${moduleName}...`);

    try {

        const prompt = promptBuilder.buildTestCasePrompt(moduleName);

        const result = await generateAI(moduleName, prompt);

        const folder = path.join(__dirname, "../generated-testcases");
        await fs.ensureDir(folder);

        const fileName = moduleName.toLowerCase().replace(/\s+/g, "-");
        const filePath = path.join(folder, `${fileName}.json`);

        await fs.writeJson(filePath, result, { spaces: 2 });

        console.log(`Generated → ${filePath}`);
        console.log(`Source → ${result.source}`);

    } catch (error) {

        console.error("Generation Failed:", error.message);
    }
}

async function run() {

    for (const moduleName of modules) {
        await generateTestCases(moduleName);
    }

    console.log("\nAll test cases generated.");
}

run();