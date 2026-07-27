import { expect, Locator, Page } from "@playwright/test";
import { Action } from "../utility/commonActions";

export class LoginPage
{
    readonly page:Page;
    readonly login_link:Locator;
    readonly username_textbox:Locator;
    readonly password_textbox:Locator;
    readonly submit_button:Locator;
    readonly password_error:Locator;
    readonly action;


    constructor(page:Page)
    {
        this.page=page;
        this.login_link= page.getByLabel('Login');
        this.username_textbox= page.getByRole('textbox', { name: 'User' });
        this.password_textbox=page.getByRole('textbox', { name: 'Password' });
        this.submit_button=page.getByRole('button', { name: 'Submit' });
        this.password_error= page.getByText('This field is required');
        this.action= new Action();
    }


    //load the webPage
    async navigatewebpage(url:string)
    {
        await this.page.goto(url)
    }

    async fillingLogin(username:string, password:string)
    {
        await this.action.click(this.login_link);
        await this.action.fill(this.username_textbox, username);
        await this.action.fill(this.password_textbox,password);
        await this.action.click(this.submit_button);
        await this.page.waitForLoadState('networkidle', {timeout: 60000});
    }

    async checkurl()
    {
         await expect(this.page).toHaveURL(/dashboard/)
    }

}


