import { test } from "../fixtures/fixtures";

test.describe("SRP",()=>{
  test.beforeEach(async({page})=>{
    await page.goto("https://www.demoblaze.com/")
  })
  test("Actions",async({page,laptop})=>{
    await laptop.performClick()
    await page.pause()
  })
})

//95-98%==> locator
//2%==> assertion