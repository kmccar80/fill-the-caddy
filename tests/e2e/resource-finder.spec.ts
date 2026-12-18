import { expect, test } from '@playwright/test'

test('homepage introduces the service and accepts a ZIP code', async ({ page }) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', { name: 'Everyday essentials, closer to home.' }),
  ).toBeVisible()
  await expect(page.getByRole('textbox', { name: '5-digit ZIP code' })).toBeVisible()
  await expect(page.getByRole('img', { name: /green tote filled with toiletries/ })).toHaveAttribute(
    'src',
    '/images/essentials-tote.webp',
  )
})

test('rejects a ZIP code that is not five digits', async ({ page }) => {
  await page.goto('/')

  const zipInput = page.getByRole('textbox', { name: '5-digit ZIP code' })
  await zipInput.fill('1234')

  expect(
    await zipInput.evaluate((input) => (input as HTMLInputElement).checkValidity()),
  ).toBe(false)
  await page.getByRole('button', { name: /Find essentials/ }).click()
  await expect(page.locator('dialog[aria-labelledby="result-title"]')).toBeHidden()
})

test('shows local resource links for a valid ZIP code', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('textbox', { name: '5-digit ZIP code' }).fill('12345')
  await page.getByRole('button', { name: /Find essentials/ }).click()

  const dialog = page.locator('dialog[aria-labelledby="result-title"]')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('#result-title')).toHaveText('Resources for 12345')
  await expect(dialog.getByRole('link', { name: /Find local programs/ })).toHaveAttribute(
    'href',
    'https://www.findhelp.org/search_results/12345',
  )
})

test('opens a category with its matching organization', async ({ page }) => {
  await page.goto('/')
  const category = page.getByRole('button', { name: /Personal care/ })
  await expect(category.locator('img')).toHaveAttribute(
    'src',
    '/images/categories/personal-care.webp',
  )
  await category.click()

  const dialog = page.locator('dialog[aria-labelledby="result-title"]')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('#result-title')).toHaveText('Personal care')
  await expect(
    dialog.getByRole('heading', { name: 'Alliance for Period Supplies' }),
  ).toBeVisible()
})

test('shows all categories and closes the resource dialog', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /View all essentials/ }).click()

  const dialog = page.locator('dialog[aria-labelledby="result-title"]')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('article.result')).toHaveCount(4)
  await dialog.getByRole('button', { name: 'Close resources' }).click()
  await expect(dialog).toBeHidden()
})

test('updates the donation guide when a different need is selected', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Donate essentials/ }).click()

  const dialog = page.locator('dialog[aria-labelledby="giving-title"]')
  await expect(dialog).toBeVisible()
  await dialog.getByLabel('What would you like to support?').selectOption('1')
  await expect(
    dialog.getByRole('heading', { name: 'National Diaper Bank Network' }),
  ).toBeVisible()
  await expect(dialog.getByRole('link', { name: /Give money/ })).toHaveAttribute(
    'href',
    'https://nationaldiaperbanknetwork.org/donate/',
  )
})
