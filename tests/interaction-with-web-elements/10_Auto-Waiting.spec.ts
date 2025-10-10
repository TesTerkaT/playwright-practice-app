// AUTO-WAITING
// http://www.uitestingplayground.com/ajax

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://www.uitestingplayground.com/ajax')
  await page.getByText('Button Triggering AJAX Request').click()
})

test('Auto-Waiting', async ({page}) => {
  const successButton = page.locator('.bg-success')

  // button .click()
  await successButton.click()

  // .textContent()
  const text1 = await successButton.textContent()
  expect(text1).toEqual('Data loaded with AJAX get request.')

  // .allTextContents() → will fail, because .allTextContents() won't wait
  // → We can create additional wait for the methods like this which do not have implemented auto wait logic
  await successButton.waitFor({state: "attached"})
  const text2 = await successButton.allTextContents()
  expect(text2).toContain('Data loaded with AJAX get request.')

  // one more example how the locator types of assertion will work without waiting
  await expect(successButton).toHaveText('Data loaded with AJAX get request.', {timeout: 20000})
})

// Other alternative ways that can be used with commands that do not have auto waiting feature implemented
// .waitFor...()
test('Alternative waits', async ({page}) => {
  const successButton = page.locator('.bg-success')

  // wait for element
  await page.waitForSelector('.bg-success')

  // wait for particular response
  await page.waitForResponse('http://www.uitestingplayground.com/ajaxdata') //inspect → network → headers → Request URL

  // wait for network calls to be completed (!NOT RECOMMENDED!)
  // = you can use this type of wait to make sure that all API calls were completed for your application and it is in completely loaded state
  await page.waitForLoadState('networkidle')

  const text3 = await successButton.allTextContents()
  expect(text3).toContain('Data loaded with AJAX get request.')
})
