
import { test as base, expect } from '@playwright/test';
import { S1_BasicFormElementsPage } from '../pages/S1_BasicFormElementsPage';

type MyFixtures = {
    basicFormElementsPage: S1_BasicFormElementsPage;
};

export const test = base.extend<MyFixtures>({

    basicFormElementsPage: async ({ page }, use) => {

        const basicFormElementsPage = new S1_BasicFormElementsPage(page);

        // SETUP
        await basicFormElementsPage.navigateToBasicFormElementsPage();

        // TEST EXECUTION -  PROVIDE PAGE OBJECT TO TEST
        await use(basicFormElementsPage);

        // TEARDOWN
        console.log('Basic Form Elements test completed');

    }

});

export { expect };  // Exports expect separately
