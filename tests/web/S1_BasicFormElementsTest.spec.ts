
import { test, expect } from '../../fixtures/test-fixtures';

import rawFormData from '../../test-data/basicFormData.json';

import { FormTestData } from '../../types/formData.types';

import { captureScreenshot } from '../../utils/screenshotUtil';

// Assign TypeScript type to JSON data
const formData: FormTestData = rawFormData;

test.describe('S1_BasicFormElements Test Suite', () => {

    // TC01: Verify form submission with valid details

    for (const user of formData.validUsers) {

        test(`TC01: Verify form submission with valid details for user: ${user.username}  @smoke`, async ({ basicFormElementsPage }) => {

            await basicFormElementsPage.enterUsername(user.username);
            await basicFormElementsPage.enterPassword(user.password);
            await basicFormElementsPage.enterEmail(user.email);
            await basicFormElementsPage.enterPhoneNumber(user.phoneNumber);
            await basicFormElementsPage.enterMessage(user.message);
            await basicFormElementsPage.clickSubmitButton();
            await basicFormElementsPage.verifySuccessMessage();
           //screenshot for each user
           // await captureScreenshot(basicFormElementsPage.page, `form-submission-${user.username}`);

        });
    }
    // TC02: Verify reset button functionality
    test('TC02 - Verify reset button functionality',async ({ basicFormElementsPage }) => {

        await basicFormElementsPage.enterUsername(formData.invalidUser.username);
        await basicFormElementsPage.enterPassword(formData.invalidUser.password);
        await basicFormElementsPage.enterEmail(formData.invalidUser.email);
        await basicFormElementsPage.enterPhoneNumber(formData.invalidUser.phoneNumber);
        await basicFormElementsPage.enterMessage(formData.invalidUser.message);

        await basicFormElementsPage.clickResetButton();

        await expect(basicFormElementsPage.usernameFieldLocator).toHaveValue('');
        await expect(basicFormElementsPage.passwordFieldLocator).toHaveValue('');
        await expect(basicFormElementsPage.emailFieldLocator).toHaveValue('');
        await expect(basicFormElementsPage.phonenumberFieldLocator).toHaveValue('');
        await expect(basicFormElementsPage.enterMessageFieldLocator).toHaveValue('');
    });

});
