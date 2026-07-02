const fs = require("fs-extra");
const path = require("path");

class Helper {

    /**
     * Returns current timestamp.
     */
    static getTimeStamp() {

        const now = new Date();

        return now
            .toISOString()
            .replace(/:/g, "-")
            .replace(/\..+/, "");

    }

    /**
     * Creates directory if it does not exist.
     */
    static async createFolder(folderPath) {

        await fs.ensureDir(folderPath);

    }

    /**
     * Save JSON file.
     */
    static async saveJson(filePath, data) {

        await fs.writeJson(filePath, data, {

            spaces: 4

        });

    }

    /**
     * Read JSON file.
     */
    static async readJson(filePath) {

        return await fs.readJson(filePath);

    }

    /**
     * Capture Screenshot.
     */
    static async takeScreenshot(page, testName) {

        const folder = path.join(

            process.cwd(),

            "reports",

            "screenshots"

        );

        await fs.ensureDir(folder);

        const fileName = `${testName.replace(/\s+/g, "_")}_${Helper.getTimeStamp()}.png`;

        const fullPath = path.join(folder, fileName);

        await page.screenshot({

            path: fullPath,

            fullPage: true

        });

        return fullPath;

    }

    /**
     * Pause execution.
     */
    static async wait(milliseconds) {

        return new Promise(resolve => {

            setTimeout(resolve, milliseconds);

        });

    }

    /**
     * Generate random string.
     */
    static randomString(length = 8) {

        const chars =

            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

        let output = "";

        for (let i = 0; i < length; i++) {

            output += chars.charAt(

                Math.floor(Math.random() * chars.length)

            );

        }

        return output;

    }

    /**
     * Generate random email.
     */
    static randomEmail() {

        return `user_${Date.now()}@testmu.ai`;

    }

    /**
     * Returns current date.
     */
    static currentDate() {

        return new Date().toLocaleDateString();

    }

}

module.exports = Helper;