import{test as base, Page} from "@playwright/test"
import { LoginPage } from "../pages/cyclos_login";


type CycloseLogin=
{
    login:Page;
}


export const test= base.extend<CycloseLogin>({
    login:async({page}, use)=>
    {
        const login= new LoginPage(page);
        await login.navigatewebpage(process.env.basic_url as string);
        await login.fillingLogin(process.env.user_name as string, process.env.pass_word as string);
       
        await use(page)
    }
})

export {expect} from "@playwright/test"





