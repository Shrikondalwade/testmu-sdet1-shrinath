const { expect } = require('@playwright/test');

class DashboardPage {

    constructor(page) {

        this.page = page;

        this.dashboardHeading = page.getByRole("heading", {
            name: "Dashboard"
        });

        this.timeAtWorkWidget = page.getByText("Time at Work");

        this.myActionsWidget = page.getByText("My Actions");

        this.quickLaunchWidget = page.getByText("Quick Launch");

        this.buzzMenu = page.getByRole("link", {
            name: "Buzz"
        });

        this.userDropdown = page.locator(".oxd-userdropdown-name");

    }

    async verifyDashboardLoaded() {

        await this.page.waitForURL(/dashboard/, {
            timeout: 15000
        });

        await expect(this.dashboardHeading).toBeVisible();

    }

    async verifyWidgetsVisible() {

        await expect(this.timeAtWorkWidget).toBeVisible();

        await expect(this.myActionsWidget).toBeVisible();

        await expect(this.quickLaunchWidget).toBeVisible();

        await expect(this.buzzMenu).toBeVisible();

    }

    async getDashboardTitle() {

        return await this.dashboardHeading.textContent();

    }

    async verifyResponsiveLayout() {

        await this.page.setViewportSize({
            width: 390,
            height: 844
        });

        await expect(this.dashboardHeading).toBeVisible();

        await this.page.setViewportSize({
            width: 1366,
            height: 768
        });

        await expect(this.dashboardHeading).toBeVisible();

    }

    async refreshDashboard() {

        await this.page.reload();

        await this.page.waitForLoadState("networkidle");

    }

    async verifyUserLoggedIn() {

        await expect(this.userDropdown).toBeVisible();

    }

}

module.exports = DashboardPage;