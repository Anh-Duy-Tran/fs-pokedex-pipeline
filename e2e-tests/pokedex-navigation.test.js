const { test, expect } = require('@playwright/test')

test('can navigate to a Pokemon page', async ({ page }) => {
  await page.goto('')
  await page.getByText('ivysaur', { exact: true }).click()
  await expect(page.getByText('chlorophyll')).toBeVisible()
})
