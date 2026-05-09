import { Locator, Page } from "@playwright/test";
import { GoogleAbstracts } from "../abstracts/GoogleAbstract";
import { GoogleText } from "../abstracts/GoogleTexts";

export class SearchField extends GoogleText{
    readonly searchField:Locator
    enterData(text: string): void {
        this.searchField.fill(text)
        this.searchField.press("Enter")
    }
    constructor(page:Page){
        super(page)
        this.searchField=page.locator("textarea#APjFqb")
    }
   
    
}