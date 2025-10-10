// INPUT FIELDS
//→ Start pw-practice app → package.json → "start": "ng serve"

import {expect, test} from "@playwright/test";
import {delay} from "rxjs/operators";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
})

test.describe('Form Layouts page', () => {
  test.beforeEach(async ({page}) => {
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
  })

  test('Input Fields', async ({page}) => {
    const inputEmail1 = page.locator('#inputEmail1')

    await inputEmail1.fill('test@test.com')  // = fill
    await inputEmail1.clear()    // = clears previously filled data (can't be chained, needs to be called separately in a new row)
    await inputEmail1.pressSequentially('test2@test.com')  // = fills out the input field simulating the keystrokes of the keyboard, it can also create a delay between the keystrokes
    await inputEmail1.clear()
    await inputEmail1.pressSequentially('test3@test.com', {delay: 500})  // = creates a delay between the keystrokes

    // Generic assertion
    // = for generic assertion, you need to use a method inputValue() that will extract the value from the locator from the input field and assign to the constant or variable. And then you can call generic assertion to perform the validations.
    const inputValue = await inputEmail1.inputValue()
    expect(inputValue).toEqual('test3@test.com')

    // Locator assertion (!RECOMMENDED!)
    // = if you use a locator assertion, you provide the locator and use a method to have value. Assigning the value inside of the input field.
    await expect(inputEmail1).toHaveValue('test3@test.com')
  })
})

