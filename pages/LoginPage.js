const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {

        this.page = page;

        // Locators
        this.usernameInput = page.locator("input[name='username']");
        this.passwordInput = page.locator("input[name='password']");
        this.loginButton = page.locator("button[type='submit']");

        // OrangeHRM Forgot Password locator
        this.forgotPasswordLink = page.locator("p.orangehrm-login-forgot-header");

        this.dashboardTitle = page.locator("h6:has-text('Dashboard')");
        this.userDropdown = page.locator(".oxd-userdropdown-name");

        this.invalidCredentialMessage = page.locator(".oxd-alert-content-text");

        this.requiredMessage = page.locator(".oxd-input-field-error-message");
    }

    async navigateToLoginPage() {

        await this.page.goto("/");

        await this.page.waitForLoadState("networkidle");

    }

    async enterUsername(username) {

        await this.usernameInput.fill(username);

    }

    async enterPassword(password) {

        await this.passwordInput.fill(password);

    }

    async clickLoginButton() {

        await this.loginButton.click();

    }

    async login(username, password) {

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickLoginButton();

    }

    async verifySuccessfulLogin() {

        await expect(this.dashboardTitle).toBeVisible();

        await expect(this.userDropdown).toBeVisible();

    }

    async verifyDashboardVisible() {

        await this.verifySuccessfulLogin();

    }

    async verifyInvalidLogin() {

        await expect(this.invalidCredentialMessage)
            .toContainText("Invalid credentials");

    }

    async clickForgotPassword() {

        await expect(this.forgotPasswordLink).toBeVisible();

        await this.forgotPasswordLink.click();

    }

    async verifyForgotPasswordPage() {

        await expect(this.page)
            .toHaveURL(/requestPasswordResetCode/);

        await expect(
            this.page.locator("h6")
        ).toContainText("Reset Password");

    }

    async verifyRequiredFieldMessage() {

        await expect(this.requiredMessage.first())
            .toContainText("Required");

    }

    async logout() {

        await this.userDropdown.click();

        await this.page.getByText("Logout").click();

        await expect(this.page)
            .toHaveURL(/login/);

    }

    async clearCredentials() {

        await this.usernameInput.clear();

        await this.passwordInput.clear();

    }

    async isLoginButtonVisible() {

        return await this.loginButton.isVisible();

    }

}

module.exports = LoginPage;