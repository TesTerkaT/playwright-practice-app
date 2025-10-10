// ASSERTIONS

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.getByText('Forms').click()
  await page.getByText('Form Layouts').click()
})

test('Assertions', async ({page}) => {
  const basicFormButton = page.locator('nb-card').filter({hasText: 'Basic form'}).locator('button')

  // General assertion
  // = will not wait, it will be just executed, will not wait for any conditions
  const value = 5
  expect(value).toEqual(5)

  const text = await basicFormButton.textContent()
  expect(text).toEqual('Submit')

  // Locator assertions → await
  // = this type of assertion will wait up to five seconds for the element to be available
  // = can interact with the web elements and the methods of the locator assertions will wait up to five seconds for the element to be available
  await expect(basicFormButton).toHaveText('Submit')

  // Soft assertion
  // = test will continue the execution even if the assertion fails (marks the test failed) (with other assertions failed assertion = failed test = stopped further execution)
  // = test will not fail and continue to run if assertion has failed
  await expect.soft(basicFormButton).toHaveText('Submit5')
  await basicFormButton.click()
})
