import { Page } from "@playwright/test";
export abstract class GoogleAbstracts{
    abstract click():void
    readonly page:Page
    constructor(page:Page){
        this.page = page
    }
    
}
