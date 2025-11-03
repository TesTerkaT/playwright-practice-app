// DIALOG BOXES
// = small window that appears on a computer screen to communicate with a user, ask a question, or prompt for a response
// → Start pw-practice app → package.json → "start": "ng serve"

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.getByText('Tables & Data').click()
  await page.getByText('Smart Table').click()
})

test('Dialog Boxes', async ({page}) => {
  page.on('dialog', dialog => {   // = listener
    expect(dialog.message()).toEqual('Are you sure you want to delete?')
    dialog.accept()
  })

  await page.getByRole('table').locator('tr', {hasText: 'mdo@gmail.com'}).locator('.nb-trash').click()
  await expect(page.locator('table tr').first()).not.toHaveText('mdo@gmail.com')
})
