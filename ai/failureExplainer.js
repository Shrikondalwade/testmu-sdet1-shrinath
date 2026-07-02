const fs = require("fs-extra");
const path = require("path");

const openai = require("../utils/openaiClient");
const promptBuilder = require("./promptBuilder");

class FailureExplainer {

    async explain(errorFilePath) {

        try {

            if (!fs.existsSync(errorFilePath)) {
                console.log("No failure log found.");
                return;
            }

            const errorText = fs.readFileSync(errorFilePath, "utf-8");

            const prompt = promptBuilder.buildFailurePrompt(errorText);

            console.log("Sending failure to OpenAI...");

            const response = await openai.chat.completions.create({

                model: process.env.OPENAI_MODEL || "gpt-4.1-mini",

                messages: [
                    {
                        role: "system",
                        content:
                            "You are an expert QA Automation Engineer specializing in Playwright."
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ],

                temperature: 0.2

            });

            const explanation =
                response.choices[0].message.content;

            const outputFolder = path.join(process.cwd(), "reports");

            await fs.ensureDir(outputFolder);

            const reportPath = path.join(
                outputFolder,
                "failure-analysis.md"
            );

            fs.writeFileSync(reportPath, explanation);

            console.log("AI Failure Analysis generated.");
            console.log(reportPath);

        } catch (err) {

            console.log("Failure explanation failed.");

            console.log(err.message);

        }

    }

}

module.exports = new FailureExplainer();