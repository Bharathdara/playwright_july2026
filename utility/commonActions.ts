import { Locator } from "@playwright/test";

export class Action
{

   
    async click(element:Locator)
    {
        await element.waitFor({state:'visible'});
        await element.click();
    }

    async fill(element:Locator, text:string)
    {
        await element.waitFor({state:'visible'});
        await element.clear();
        await element.fill(text);
    }


}