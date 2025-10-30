// TOOLTIPS
// = little messages that pop up near the button when you hover over the button
// → Start pw-practice app → package.json → "start": "ng serve"

import {expect, test} from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.goto('http://localhost:4200')
  await page.getByText('Modal & Overlays').click()
  await page.getByText('Tooltip').click()
})

test('Tooltips', async ({page}) => {
  const tooltipCard = page.locator('nb-card', {hasText: 'Tooltip Placements'})
  await tooltipCard.getByRole('button', {name: 'Top'}).hover()

  page.getByRole('tooltip')   // ! works only if you have a role "tooltip" created

  // Variant 1:
  const tooltip = await page.locator('nb-tooltip').textContent()
  expect(tooltip).toEqual('This is a tooltip')

  // Variant 2:
  const tooltip2 = await page.locator('nb-tooltip')
  expect(tooltip2).toHaveText('This is a tooltip')
})
