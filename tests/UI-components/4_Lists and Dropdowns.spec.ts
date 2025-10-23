// LISTS AND DROPDOWNS
//→ Start pw-practice app → package.json → "start": "ng serve"

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
})

test('Lists and Dropdowns', async ({page}) => {
  const dropdownMenu = page.locator('ngx-header nb-select')
  await dropdownMenu.click()

  // → how to select items from the list → getByRole()
  await page.getByRole('list')  // 'list'= can be used when the list has a UL tag
  await page.getByRole('listitem')  // 'listitem'= can be used when the list has a LI tag

  // → how to select items from the list → locator()
  const optionsList = page.getByRole('list').locator('nb-option')
  const optionList = page.locator('nb-option-list nb-option') // better version than above line (child and parent selectors)

  await expect(optionList).toHaveText(['Light','Dark', 'Cosmic', 'Corporate'])

  await optionList.filter({hasText: 'Cosmic'}).click()

  // validation of the background color, which is changed when we select one of the options
  // = we can make a validation that property of background color for this particular element is matching the RGB code of the color
  const header = page.locator('nb-layout-header')
  await expect(header).toHaveCSS('background-color', 'rgb(50, 50, 89)')

  // selecting all the items from the list one by one and then validating that for each of the selection we have the color change of the application
  const colors = {
    'Light': 'rgb(255, 255, 255)',
    'Dark': 'rgb(34, 43, 69)',
    'Cosmic': 'rgb(50, 50, 89)',
    'Corporate': 'rgb(255, 255, 255)'
  }

  await dropdownMenu.click()
  for (const color in colors) {   // FOR IN loop because we are looping through the object colors, we're looping through the object of the values
                                  // color = iterator
    await optionList.filter({hasText: color}).click()
    await expect(header).toHaveCSS('background-color', colors[color])
    if(color != 'Corporate')      // closing loop
      await dropdownMenu.click()  // in order to repeat this loop, we want to open it again and to begin this loop.
  }
})
