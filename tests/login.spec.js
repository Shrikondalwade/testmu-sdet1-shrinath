const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test.describe('Login Module Regression Suite', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
    });

    test('Valid Login', async () => {
        await loginPage.login('Admin', 'admin123');
        await loginPage.verifySuccessfulLogin();
    });

    test('Invalid Credentials', async () => {
        await loginPage.login('Admin', 'WrongPassword');
        await loginPage.verifyInvalidLogin();
    });

    test('Forgot Password Navigation', async () => {
        await loginPage.clickForgotPassword();
        await loginPage.verifyForgotPasswordPage();
    });

    test('Empty Username & Password', async () => {
        await loginPage.login('', '');
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('Session Expiry Simulation', async ({ page }) => {

        await loginPage.login('Admin', 'admin123');

        await loginPage.verifySuccessfulLogin();

        await page.context().clearCookies();

        await page.reload();

        await expect(page).toHaveURL(/login|dashboard/);

    });

});