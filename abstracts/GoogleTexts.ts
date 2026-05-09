import { Page } from "@playwright/test";

export abstract class GoogleText{

    readonly page:Page
    abstract enterData(text:string):void
    constructor(page:Page){
        this.page = page
    }
}