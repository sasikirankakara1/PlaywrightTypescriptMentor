import { Page } from '@playwright/test';
export abstract class Header{

    readonly page:Page
    constructor(page:Page){
        this.page=page
    }
    abstract performClick():void
}