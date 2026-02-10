

exports.LoginPage = class LoginPage{

    constructor(page){

        // Get the object locators
        this.page = page
        this.username = page.getByRole('textbox', { name: 'Username' })
        this.password = page.getByRole('textbox', { name: 'Password' })
        this.signInButton = page.getByRole('button', { name: ' Login' })
    }

    // Define the actions

    async gotoLoginPage(url){
        
        await this.page.goto(url)
    }

    async login(username, password){

        await this.username.fill(username)
        await this.password.fill(password)
        await this.signInButton.click()


    }


}