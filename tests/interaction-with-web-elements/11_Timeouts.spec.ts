// TIMEOUTS
// → override in settings = playwright.config.ts
// → override the timeout for the action by providing the timeout inside of the command

import {test} from "@playwright/test";

test.beforeEach(async ({page}, testInfo) => {   // = modify the test timeout for a particular test suite
  await page.goto('http://www.uitestingplayground.com/ajax')
  await page.getByText('Button Triggering AJAX Request').click()
  testInfo.setTimeout(testInfo.timeout + 2000)  // = this will modify the default timeout for plus two seconds and it will be applied for every test in this particular test suite
})

test('Timeouts', async ({page}) => {
  test.setTimeout(10000)  // = overriding the test timeout for a particular test
  test.slow() // = will increase the default timeout in three times to allow your test a little bit more time to continue the execution

  const successButton = page.locator('.bg-success')

  await successButton.click({timeout: 16000})   // command timeout = this action timeout setting will override the action timeout that we configured in the playwright.config.ts
})
