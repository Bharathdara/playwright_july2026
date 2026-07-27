import {expect, test} from "@playwright/test"
import { LoginPage } from "../pages/cyclos_login"


test('TS 001 : Verify the user is able to login ', async({page})=>
{
    
   const login= new LoginPage(page);
   await login.navigatewebpage(process.env.basic_url as string);
   await login.fillingLogin(process.env.user_name as string, process.env.pass_word as string);
   await login.checkurl()

})

test('TS 002 : Verify the user is able to login by giving only username ', async({page})=>
{
    
   const login= new LoginPage(page);
   await login.navigatewebpage(process.env.basic_url as string);
   await login.fillingLogin('demo','');
   await  expect(login.password_error).toContainText('This field is required')

})