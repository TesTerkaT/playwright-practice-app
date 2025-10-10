// HOW TO FIND LOCATOR

import {test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.getByText('Forms').click()
  await page.getByText('Form Layouts').click()
})

test('Locator Syntax Rules', async ({page}) => {
  // by TAG NAME = in order to find element by tag name, provide a tag name as input string
  await page.locator('input').first().click() // .first = click on the very first input element that you have found

  // by ID → #
  await page.locator('#inputEmail1').click()  // I'm using a method click and since click is our action method that returns a promise I need to use Await in front of it

  // by CLASS value → .
  page.locator('.shape-rectangle')

  // by ATTRIBUTE → [ ] = we put a square braces and put value inside of it
  page.locator('[placeholder="Email"]')

  // by entire/full CLASS value
  page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

  // COMBINE DIFFERENT SELECTORS (no space between selectors) = if you want to combine different web elements and different selectors, put them one by one
  page.locator('input[placeholder="Email"][nbinput].shape-rectangle')

  // by PARTIAL TEXT MATCH → :text(" ")
  page.locator(':text("Using")')

  // by EXACT TEXT → :text-is(" ")
  page.locator(':text-is("Using the Grid")')

  // by XPath (! NOT RECOMMENDED !)
  page.locator('//*[@id="inputEmail1"]')
})
