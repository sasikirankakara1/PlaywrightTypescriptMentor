import { expect, Locator, Page } from "@playwright/test";
import { Header } from "../abstracts/Header";

export class DemoBlazeHome extends Header{
    readonly loginBtn:Locator
    constructor(page:Page){
        super(page)
        this.loginBtn=page.locator("a#login")
    }
    performClick(): void {

        this.loginBtn.waitFor()
        // this.loginBtn.click()
        expect(this.loginBtn).toBeVisible()
        this.loginBtn.click()


    }
    
}