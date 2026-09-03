import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../../src/pages/LoginPage';

let loginPage: LoginPage;

Given('I open the application', async function (this: CustomWorld) {

    loginPage = new LoginPage(this.page);

    await loginPage.openApplication();

});

When('I enter username {string}', async function (this: CustomWorld, username: string) {

    await loginPage.enterUsername(username);

});

When('I enter password {string}', async function (this: CustomWorld, password: string) {

    await loginPage.enterPassword(password);

});

When('I click login', async function () {

    await loginPage.clickLogin();

});

Then('I should login successfully', async function () {

    await loginPage.verifyLogin();

});
