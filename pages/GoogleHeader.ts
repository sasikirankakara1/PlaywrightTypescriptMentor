import { Locator, Page } from "@playwright/test";
import { GoogleAbstracts } from "../abstracts/GoogleAbstract";

export class GoogleHeader extends GoogleAbstracts{
    constructor(page:Page){
        super(page)
        this.aboutBtn=page.locator("a[class='MV3Tnb']").first()

    }
    readonly aboutBtn:Locator
    click(): void {
       this.aboutBtn.click()
    }
    
    
   
    
}