import { Page, expect } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    txtUsername = '#user-name';

    txtPassword = '#password';

    btnLogin = '#login-button';

    async openApplication() {

        await this.page.goto('https://www.saucedemo.com/');

    }

    async enterUsername(username: string) {

        await this.page.fill(this.txtUsername, username);

    }

    async enterPassword(password: string) {

        await this.page.fill(this.txtPassword, password);

    }

    async clickLogin() {

        await this.page.click(this.btnLogin);

    }

    async verifyLogin() {

        await expect(this.page).toHaveURL(/inventory/);

    }

}
