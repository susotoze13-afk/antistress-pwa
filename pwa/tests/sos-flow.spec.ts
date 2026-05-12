import { test, expect } from '@playwright/test'

test.describe('SOS flow', () => {
  test('home screen shows SOS button', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('button', { name: /SOS/i })).toBeVisible()
  })

  test('SOS button navigates to diagnostic', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /SOS/i }).click()
    await expect(page.getByText(/что сейчас происходит/i)).toBeVisible()
  })

  test('selecting state moves to intensity step', async ({ page }) => {
    await page.goto('/sos')
    await page.getByText(/тревога/i).first().click()
    await expect(page.getByText(/насколько сильно/i)).toBeVisible()
  })

  test('selecting intensity shows technique', async ({ page }) => {
    await page.goto('/sos')
    await page.getByText(/тревога/i).first().click()
    await page.getByText('3').first().click()
    await expect(page.getByText(/мин/i)).toBeVisible({ timeout: 5000 })
  })

  test('crisis link is visible on technique screen', async ({ page }) => {
    await page.goto('/sos')
    await page.getByText(/тревога/i).first().click()
    await page.getByText('3').first().click()
    await expect(page.getByText(/8-800/)).toBeVisible({ timeout: 5000 })
  })
})
