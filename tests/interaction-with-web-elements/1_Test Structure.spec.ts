// IMPORT
import {test} from '@playwright/test'

// TEST
test('test name', () => {

})

// TEST SUITE
test.describe('test suite name', () => {
 test('test name', () => {

 })
})

// PAGE
test('test page function', async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.pause(); // keeps browser open here until you close it manually
})
