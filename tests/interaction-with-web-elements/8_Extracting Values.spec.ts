// EXTRACTING VALUES

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.getByText('Forms').click()
  await page.getByText('Form Layouts').click()
})

test('Extracting Values', async ({page}) => {
  // single text value → use method: .textContent()
  // = if you want to grab a single text from the web page for your web element, you need to use method .textContent()
  const basicForm = page.locator('nb-card').filter({hasText: 'Basic form'})
  const buttonText = await basicForm.locator('button').textContent() // = playwright will take the text from this button and assign it to the variable
  expect(buttonText).toEqual('Submit')

  // all text values → use method: .allTextContents()
  // = if you want to grab all text elements for the list of the web elements, you need to use a method .allTextContents()
  const allRadioButtonsLabels = await page.locator('nb-radio').allTextContents()
  expect(allRadioButtonsLabels).toContain('Option 1')

  // input value → use method: .inputValue()
  // = if you want to get the property value of the input fields, for example, which is not a text, you need to use a method .inputValue()
  // = if you want to grab a value from the web page, which is not a text, which is an input field value, you need to use a method input value and it will return a text that is inside of this input value
  // (not all texts that you see on the page is actually a text, some are properties or hidden values that are located in the properties)
  const emailField = basicForm.getByRole('textbox', {name: 'Email'})
  await emailField.fill('test@test.com')
  const emailValue = await emailField.inputValue()
  expect(emailValue).toEqual('test@test.com')

  // attribute value → use method: .getAttribute('')
  // = if you want to get the value of any attributes on the web page, use method .getAttribute('') as an argument, provide the name of the attribute and you will get the value of that particular attribute
  const placeholderValue = await emailField.getAttribute('placeholder')
  expect(placeholderValue).toEqual('Email')
})
