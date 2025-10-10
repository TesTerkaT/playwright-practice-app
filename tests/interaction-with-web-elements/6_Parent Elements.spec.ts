// PARENT ELEMENTS

import {test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.getByText('Forms').click()
  await page.getByText('Form Layouts').click()
})

// How to find/locate parent web elements and how to use this technique to find a unique elements on the web page
// → we need to find something unique about each of the element in order to exactly locate the element we are looking for
// → by providing a second argument into the locator method, you can filter the output of this locator method and you can filter either by text or by the locator

test('Parent Elements', async ({page}) => {
  // → by providing a second attribute/argument into the locator method - as TEXT (= filtering by text) (= build-in feature)
  // “nb-card” = target element we want to find
  // “Using the grid” = second argument that we can provide to the locator method in form of the object that would specify our details for this search (we want to find nb-card that has text “Using the grid”)
  await page.locator('nb-card', {hasText: 'Using the grid'}).getByRole('textbox', {name: 'Email'}).click()

  // → by providing a second attribute/argument into the locator method - as LOCATOR method (= filtering by locator) (= build-in feature)
  await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('textbox', {name: 'Email'}).click()

  // → by using method - FILTER method (= has similar capabilities as the second argument has for the locator method, but is independent method in the playwright)
  await page.locator('nb-card').filter({hasText: 'Basic form'}).getByRole('textbox', {name: 'Email'}).click()

  // → by using a locator - as  FILTER
  await page.locator('nb-card').filter({has: page.locator('.status-danger')}).getByRole('textbox', {name: 'Password'}).click()

  // → by using unique combination of elements
  await page.locator('nb-card').filter({has: page.locator('nb-checkbox')}).filter({hasText: 'Sign in'}).getByRole('textbox', {name: 'Email'}).click()

  // → by using XPath = '..' (=when you want to go one level up) (! NOT RECOMMENDED)
  await page.locator(':text-is("Using the grid")').locator('..').getByRole('textbox', {name: 'Email'}).click()
})
