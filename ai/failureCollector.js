const FailureExplainer = require("./failureExplainer");
const { recordRun } = require("../ai-agents/flakyTestAgent");
const fs = require("fs-extra");
const path = require("path");

/**
 * AI Failure Collector (Agent Layer)
 * - Collects failures
 * - Sends to AI explainer
 * - Logs for flaky detection
 * - Stores structured AI output
 */
class FailureCollector {

    /**
     * @param {Object} options
     * @param {string} options.testName
     * @param {Error|string} options.error
     * @param {import('@playwright/test').Page} [options.page]
     * @param {Object|string|null} [options.apiResponse]
     */
    static async collect({
        testName,
        error,
        page = null,
        apiResponse = null,
        testInfo 
    }) {

        try {

            const errorMessage =
                error instanceof Error
                    ? error.stack || error.message
                    : String(error);

            console.log(`\n🤖 AI Failure Collector → ${testName}\n`);

            // STEP 1: Send to AI Explainer
            const analysis = await FailureExplainer.explain({
                testName,
                error: errorMessage,
                page,
                apiResponse
            });
            if (testInfo) {
            await testInfo.attach("AI Failure Analysis", {
        body: JSON.stringify(analysis, null, 2),
        contentType: "application/json"
            });
            }
            

            // STEP 2: Log for flaky detection (AGENT MEMORY)
            recordRun(testName, "failed", 0);

            // STEP 3: Save AI analysis output
            const reportDir = path.join(process.cwd(), "reports", "llm-output");
            await fs.ensureDir(reportDir);

            const filePath = path.join(
                reportDir,
                `${testName.replace(/\s+/g, "_")}_failure.json`
            );

            await fs.writeJson(filePath, analysis, { spaces: 2 });

            console.log(`📄 AI Failure Report Saved → ${filePath}`);

            // STEP 4: Print quick AI insight (optional but good for demo)
            if (analysis?.rootCause) {
                console.log(`🧠 Root Cause: ${analysis.rootCause}`);
            }

        } catch (err) {
            console.error("❌ Failure Collector Error:", err.message);
        }
    }
}

module.exports = FailureCollector;