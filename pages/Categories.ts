import { expect, Locator, Page } from "@playwright/test";
import { Header } from "../abstracts/Header";

export class Categories extends Header{
    readonly laptopsBtn:Locator
    constructor(page:Page){
        super(page)
        this.laptopsBtn=page.getByRole("link",{name:'Laptops'})
    }
    performClick(): void {
        expect(this.laptopsBtn).toBeVisible()
        this.laptopsBtn.click()
    }
    
}