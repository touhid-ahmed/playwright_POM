import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/login'


test('Login test', async({ page })=>{


    const loginPage = new LoginPage(page)

    await loginPage.gotoLoginPage('https://the-internet.herokuapp.com/login')
    await loginPage.login('tomsmith', 'SuperSecretPassword')


})