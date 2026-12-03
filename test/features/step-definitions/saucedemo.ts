import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';

// Step 1: Open SauceDemo login page
Given('I am on the SauceDemo login page', async () => {
    await browser.url('https://www.saucedemo.com/');
});

// Step 2: Enter username and password and click Login
When('I login with username {string}', async (username: string) => {

    await $('[data-test="username"]').setValue(username);

    await $('[data-test="password"]').setValue('secret_sauce');

    await $('[data-test="login-button"]').click();

});

// Step 3: Check the expected result
Then('I should see {string}', async (message: string) => {

    if (message === 'Products') {

        const productsTitle = $('span.title');

        await productsTitle.waitForDisplayed();

        expect(await productsTitle.getText()).to.equal('Products');

    } else {

        const errorMessage = $('[data-test="error"]');

        await errorMessage.waitForDisplayed();

        expect(await errorMessage.getText()).to.include(message);

    }

});