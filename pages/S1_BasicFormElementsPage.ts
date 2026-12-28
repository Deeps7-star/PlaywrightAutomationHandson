import { Page, expect } from '@playwright/test';
export class S1_BasicFormElementsPage {

// 1. CONSTRUCTOR
    constructor(public readonly page: Page) {}

// 2. LOCATORS
    readonly  usernameFieldLocator  = this.page.getByTestId('username-input');
    readonly  passwordFieldLocator  = this.page.getByPlaceholder('Enter Password');
    readonly  emailFieldLocator  = this.page.getByTestId('email-input');
    readonly  phonenumberFieldLocator  = this.page.locator('#phoneInput');
    readonly  enterMessageFieldLocator  = this.page.locator('#messageTextarea');
    readonly  submitButtonLocator  = this.page.getByRole('button', { name: 'Submit' });
    readonly  resetButtonLocator  = this.page.getByRole('button', { name: 'Reset' });
    readonly  successMessageLocator  = this.page.locator('#formSuccessMessage')

// 3. NAVIGATION
    async navigateToBasicFormElementsPage() {
        await this.page.goto('/test-data/preview.html');
    }

//4. PAGE ACTIONS
            async enterUsername(username: string) {
                await this.usernameFieldLocator.fill(username);
            }
            async enterPassword(password: string) {
                await this.passwordFieldLocator.fill(password);
            }
            async enterEmail(email: string) {
                await this.emailFieldLocator.fill(email);
            }
            async enterPhoneNumber(phoneNumber: string) {
                await this.phonenumberFieldLocator.fill(phoneNumber);
            }
            async enterMessage(message: string) {
                await this.enterMessageFieldLocator.fill(message);
            }
            async clickSubmitButton() {
                await this.submitButtonLocator.click();
            }
            async clickResetButton() {
                await this.resetButtonLocator.click();
            }

//5. VALIDATIONS
            async verifySuccessMessage() {
                await expect(this.successMessageLocator).toBeVisible();
            }
}

