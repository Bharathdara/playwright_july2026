import { Locator, Page } from "@playwright/test";
import { Action } from "../utility/commonActions";


export class QRCodePage
{
    readonly page:Page;
    readonly banking_link:Locator;
    readonly qrcode_link:Locator;
    readonly amount_textbox:Locator;
    readonly generate_qrcodebutton:Locator;
    readonly action;

    constructor(page:Page)
    {
        this.page=page;
        this.banking_link= page.locator('[id="menu_banking"]');
        this.qrcode_link= page.locator('[class="nav-item-text"]').nth(3);
        this.amount_textbox=page.locator('[type="tel"]');
        this.generate_qrcodebutton= page.locator('[type="button"]').last();
        this.action= new Action();
    }

    async generateQRCode(amt:string)
    {
       await  this.action.click(this.banking_link);
       await  this.action.click(this.qrcode_link);
       await  this.action.fill(this.amount_textbox,amt);
       await  this.action.click(this.generate_qrcodebutton);
    }


}

















