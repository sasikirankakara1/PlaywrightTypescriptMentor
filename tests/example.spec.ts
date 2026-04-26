import { test,expect } from "../fixtures/fixtures";
test.describe("Agile Travel",()=>{
    test.beforeEach(async({page})=>{
      await page.goto('/AutomationPractice/')
    })

    test.skip("hi",async({page,home,context})=>{
      expect(page).toHaveTitle(process.env.title!)
      await home.loginForm(process.env.uname!,process.env.password!)
      await context.storageState({path:'one.json'})
      await page.pause()
    })
    
test.skip("hie",async({page,context})=>{
  await context.setStorageState("one.json")
  const loc=page.locator("select[name='fromPort']")
  loc.selectOption('Sydney')
  await page.pause()
})
test("alerts",async({page})=>{
  await page.getByPlaceholder("Enter Your Name").fill("Hellos,Worlds")
   const e=page.on('dialog',(d)=>{
    console.log(d.message())
    d.accept()
  })
  await e.getByRole('button',{name:'Alert'}).click()
  await page.pause()
})
})