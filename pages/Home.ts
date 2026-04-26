import { Locator, Page } from "@playwright/test";

export class Home{

    readonly page:Page
    readonly userName:Locator
    readonly passWord:Locator
    readonly checkBox:Locator
    readonly loginBtn:Locator
    constructor(page:Page){
        this.page=page
        this.userName=page.locator("input#username")
        this.passWord=page.locator("input#password")
        this.checkBox=page.locator("input#remember_me")
        this.loginBtn=page.getByRole('button',{name:'Sign in'})
    }
    async loginForm(uname:string,passcode:string){
       await this.userName.fill(uname)
        await this.passWord.fill(passcode)
        await this.checkBox.click()
       await this.loginBtn.click()
    }
}