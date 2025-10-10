// HOOKS
// outside test suite hooks are applied to ALL the TESTS in a FILE
// outside test suite hook is superior to test suite
test.beforeAll
test.beforeEach
test.afterEach
test.afterAll

import {test} from "@playwright/test";

test.beforeEach(async ({page}) => {   //will be executed for all the tests in this file
  await page.goto('http://localhost:4200')
  await page.getByText('Forms').click()
})

test('navigate to Layouts', async ({page}) => {
  await page.getByText('Form Layouts').click()
})

test('navigate to Datepicker', async ({page}) => {
  await page.getByText('Datepicker').click()
})

// Test suite

test.describe('test suite 1', () => {
  test.beforeEach(async ({page}) => { // will be executed only for this test suite
    await page.goto('http://localhost:4200')
    await page.getByText('Forms').click()
  })
  test('navigate to Layouts', async ({page}) => {
    await page.getByText('Form Layouts').click()
  })

  test('navigate to Datepicker', async ({page}) => {
    await page.getByText('Datepicker').click()
  })
})

