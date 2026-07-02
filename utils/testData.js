const fs = require("fs-extra");
const path = require("path");

class TestData {

    /**
     * Read any JSON file from data folder.
     */
    static async get(fileName) {

        const filePath = path.join(

            process.cwd(),

            "data",

            fileName

        );

        return await fs.readJson(filePath);

    }

    /**
     * Login Test Data
     */
    static async loginData() {

        return await this.get("loginData.json");

    }

    /**
     * Dashboard Test Data
     */
    static async dashboardData() {

        return await this.get("dashboardData.json");

    }

    /**
     * API Test Data
     */
    static async apiData() {

        return await this.get("apiData.json");

    }

}

module.exports = TestData;