// RADIO BUTTONS
//→ Start pw-practice app → package.json → "start": "ng serve"

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
})

test.describe('Form Layouts page', () => {
  test.beforeEach(async ({page}) => {
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
  })

  test('Radio Buttons', async ({page}) => {
    const usingTheGridForm = page.locator('nb-card', {hasText: 'Using the Grid'})

    await usingTheGridForm.getByLabel('Option 1').check({force: true})  // marked as visually hidden = in order to bypass this validation of the availability, we need to pass the parameter force. True, by providing the force, true, we disabling the verification of different statuses that check command is waiting for.
    await usingTheGridForm.getByRole('radio', {name: 'Option 2'}).check({force: true})

    // Generic assertion
    const radioStatus = await usingTheGridForm.getByRole('radio', {name: 'Option 2'}).isChecked() // isChecked() = will check the status of this radio button and will return us a boolean. Is it true or false? So if this radio button is checked, radio status value will be true. If it's not check radio status, value will be false.
    expect(radioStatus).toBeTruthy()

    // Locator assertion
    await expect(usingTheGridForm.getByRole('radio', {name: 'Option 2'})).toBeChecked()

    // validating that Option 1 is not checked anymore
    expect(await usingTheGridForm.getByRole('radio', {name: 'Option 1'}).isChecked()).toBeFalsy()

    // validating that Option 2 is checked
    expect(await usingTheGridForm.getByRole('radio', {name: 'Option 2'}).isChecked()).toBeTruthy()
  })
})
