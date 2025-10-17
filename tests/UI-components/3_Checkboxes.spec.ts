//  CHECKBOXES
//→ Start pw-practice app → package.json → "start": "ng serve"

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
})

test('Checkboxes', async ({page}) => {
  await page.getByText('Modal & Overlays').click()
  await page.getByText('Toastr').click()

  await page.getByRole('checkbox', {name: 'Hide on click'}).click({force: true})  // click() = will only click on it, in this case unchecks the checkbox (force because checkbox is visually hidden)
  await page.getByRole('checkbox', {name: 'Hide on click'}).check({force: true})  // check() = will check the checkbox (the status will be checked)
  await page.getByRole('checkbox', {name: 'Hide on click'}).uncheck({force: true})  // uncheck() = unchecks the checkbox

  // → select all checkboxes or unselect all checkboxes on the page
  // = we need to take the locator of all checkboxes on the page, and then we need to loop through those checkboxes and check them or uncheck them
  const allCheckboxes = page.getByRole('checkbox')
  for(const checkbox of await allCheckboxes.all()) {    // all() = In order to loop through the elements, we need to convert them into the array. And in order to do that, we need to call a method all() which will create an array out of the list of this element.
      await checkbox.check({force: true})
      expect(await checkbox.isChecked()).toBeTruthy()
  }
  for(const checkbox of await allCheckboxes.all()) {
    await checkbox.uncheck({force: true})
    expect(await checkbox.isChecked()).toBeFalsy()
  }
})


