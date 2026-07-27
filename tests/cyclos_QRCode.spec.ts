import {test} from "../fixtures/login_fixture"
import { LoginPage } from "../pages/cyclos_login"
import { QRCodePage } from "../pages/cyclos_QR_CodePage";

test('TS 002: Verify the user is able to Generate QRCode', async({login})=>
{
    
      
   const qrcode= new QRCodePage(login);
   await qrcode.generateQRCode('1');

})