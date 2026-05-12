import { test, expect } from '@playwright/test'

test.describe('Crisis screen', () => {
  test('crisis page shows phone number', async ({ page }) => {
    await page.goto('/crisis')
    await expect(page.getByText('8-800-2000-122')).toBeVisible()
  })

  test('phone number is a tel: link', async ({ page }) => {
    await page.goto('/crisis')
    const link = page.getByRole('link', { name: /позвонить/i })
    await expect(link).toHaveAttribute('href', 'tel:88002000122')
  })

  test('diary crisis keyword shows banner', async ({ page }) => {
    await page.goto('/diary/new')
    const textarea = page.locator('textarea').first()
    await textarea.fill('хочу убить себя')
    await expect(page.getByText(/помощь рядом/i)).toBeVisible()
  })
})
