// WEB TABLES
// → Start pw-practice app → package.json → "start": "ng serve"

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.getByText('Tables & Data').click()
  await page.getByText('Smart Table').click()
})

// Test scenario 1:
// We will take a third user.
// We will find this user by his email (email is a unique identifier).
// We're going to find this row and we will modify age for this user.

test('Web Tables 1', async ({page}) => {

  // → locate the row by any TEXT in the row
  const targetRow = page.getByRole('row', {name: 'twitter@outlook.com'})
  await targetRow.locator('.nb-edit').click()
  await page.locator('input-editor').getByPlaceholder('Age').clear() // First we need to clear the existing value
  await page.locator('input-editor').getByPlaceholder('Age').fill('35')
  await page.locator('.nb-checkmark').click()
})

// Test scenario 2:
// We will navigate to the second page of this table.
// We will update a user with ID 11.
// We want to update email to a new value of a user ID 11.

test('Web Tables 2', async ({page}) => {

  // → locate the row based on the VALUE in the specific column
  await page.locator('.ng2-smart-page-link', {hasText:'2'}).click() // better option (faster)
  // await page.locator('.ng2-smart-pagination-nav').getByText('2').click() //(other option)
  const targetRowByID = page.getByRole('row', {name: '11'}).filter({has: page.locator('td').nth(1).getByText('11')})
  await targetRowByID.locator('.nb-edit').click()
  await page.locator('input-editor').getByPlaceholder('E-mail').clear()
  await page.locator('input-editor').getByPlaceholder('E-mail').fill('test@email.com')
  await page.locator('.nb-checkmark').click()
  await expect(targetRowByID.locator('td').nth(5)).toHaveText('test@email.com')
})

// → How to loop through the table rows and make a validation of the table rows

// Test scenario 3:
// Make a validation that when I search by age of 20,
// the output that I have in the table has only the values that have a 20 years old
// and we don't have anything else in this table.

test('Web Tables 3', async ({page}) => {

  // → test FILTER of the table
  const ages = ['20', '30', '40', '200']  // = test data we want to use
  for(const age of ages) {    // = loop to loop,  age = iterator
    await page.locator('input-filter').getByPlaceholder('Age').clear()
    await page.locator('input-filter').getByPlaceholder('Age').fill(age)
    // await page.waitForTimeout(500) // = when there is a little delay (playwright is running faster than the change of the layout of the table)
    const ageRows = page.locator('tbody tr')  // this locator will give us all the rows inside of the table body

    for(const row of await ageRows.all()) { // all() = will create array of the web elements (→ add await)
      const cellValue = await row.locator('td').last().textContent()

      if(age === '200'){
          await expect(page.locator('table td', { hasText: 'No data found' })).toBeVisible()  // = locator assertion = best practice
          // expect(await page.getByRole('table').textContent()).toContain('No data found')  // = generic assertion → Use only if you must read entire text content.
          // await expect(page.locator('table td')).toHaveText('No data found')  // = locator assertion = Good when the table has only ONE CELL. Not reliable for multi-cell tables.
      } else {
          expect(cellValue).toEqual(age)
      }
    }
  }
})
