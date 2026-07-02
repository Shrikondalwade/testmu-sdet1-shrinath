require("dotenv").config();

const OpenAI = require("openai");
const logger = require("./logger");

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

class OpenAIClient {

    /**
     * Sends a prompt to OpenAI and returns the response.
     * @param {string} prompt
     * @returns {Promise<string>}
     */
    static async generateResponse(prompt) {

        try {

            logger.info("Sending prompt to OpenAI...");

            const response = await client.chat.completions.create({

                model: process.env.OPENAI_MODEL || "gpt-4.1-mini",

                messages: [

                    {
                        role: "system",
                        content:
                            "You are an experienced Software Development Engineer in Test (SDET). Analyze Playwright failures and provide clear root cause analysis with recommended fixes."
                    },

                    {
                        role: "user",
                        content: prompt
                    }

                ],

                temperature: 0.2,

                max_tokens: 700

            });

            const result = response.choices[0].message.content;

            logger.info("OpenAI response received successfully.");

            return result;

        } catch (error) {

            logger.error(`OpenAI Error: ${error.message}`);

            if (error.status === 401) {
                return "OpenAI Authentication Failed. Please verify your OPENAI_API_KEY.";
            }

            if (error.status === 429) {
                return "OpenAI Rate Limit Exceeded. Please try again later.";
            }

            if (error.status === 500) {
                return "OpenAI Server Error. Please retry after some time.";
            }

            return `Unable to generate AI explanation. Error: ${error.message}`;

        }

    }

}

module.exports = OpenAIClient;