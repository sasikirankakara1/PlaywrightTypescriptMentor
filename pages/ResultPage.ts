import { expect, Locator, Page } from "@playwright/test";
import { GoogleAbstracts } from "../abstracts/GoogleAbstract";
import { GoogleText } from "../abstracts/GoogleTexts";

export class ResultPage extends GoogleText{
    readonly searchFiled:Locator
    constructor(page:Page){
        super(page)
        this.searchFiled = page.locator("textarea#APjFqb")
    }
    enterData(text: string): void {
        this.searchFiled.fill(text)
        this.searchFiled.press("Enter")
        expect(this.searchFiled).toBeVisible()
        
    }
    

}

