// CHILD ELEMENTS

import {test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.getByText('Forms').click()
  await page.getByText('Form Layouts').click()
})

// How to find child elements
test('Child Elements', async ({page}) => {
  // → within the same method locator, separated by space (this syntax is more compact)
  await page.locator('nb-card nb-radio :text-is("Option 1")').click()

  // → chaining the locators one by one
  await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click()

  // → combination of regular locator method and user-facing locator
  await page.locator('nb-card').getByRole('button', {name: 'Sign in'}).first().click() // locator('nb-card') is not needed here but it's just for comparison with other methods

  // → by using index of the element
  await page.locator('nb-card').nth(3).getByRole('button').click() // 3 = 4. element (index always start with zero)
})
