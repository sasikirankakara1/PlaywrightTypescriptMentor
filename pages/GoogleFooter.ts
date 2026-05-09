import { Locator, Page } from "@playwright/test";
import { GoogleAbstracts } from "../abstracts/GoogleAbstract";

export class GoogleFooter extends GoogleAbstracts{
    readonly advertiseBtn:Locator
    constructor(page:Page){
        super(page)
        this.advertiseBtn=page.locator("a[class='pHiOh']").first()
    }
    click(): void {
       this.advertiseBtn.click()
    }

    
}