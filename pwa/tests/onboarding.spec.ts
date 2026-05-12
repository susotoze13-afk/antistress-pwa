import { test, expect } from '@playwright/test'

test.describe('Onboarding', () => {
  test('shows disclaimer on step 1', async ({ page }) => {
    await page.goto('/onboarding')
    await expect(page.getByText(/важно прочитать/i)).toBeVisible()
    await expect(page.getByText(/не является медицинским изделием/i)).toBeVisible()
  })

  test('Accept moves to PHQ-9 step', async ({ page }) => {
    await page.goto('/onboarding')
    await page.getByRole('button', { name: /принять/i }).click()
    await expect(page.getByText(/один вопрос/i)).toBeVisible()
  })

  test('Skip PHQ-9 moves to auth step', async ({ page }) => {
    await page.goto('/onboarding')
    await page.getByRole('button', { name: /принять/i }).click()
    await page.getByText(/пропустить/i).click()
    await expect(page.getByText(/войди через telegram/i)).toBeVisible()
  })

  test('Q9 answer > 0 shows crisis contact', async ({ page }) => {
    await page.goto('/onboarding')
    await page.getByRole('button', { name: /принять/i }).click()
    await page.getByText(/несколько дней/i).click()
    await expect(page.getByText(/ты не один/i)).toBeVisible()
    await expect(page.getByText(/8-800-2000-122/)).toBeVisible()
  })

  test('Continue without login sets guest mode', async ({ page }) => {
    await page.goto('/onboarding')
    await page.getByRole('button', { name: /принять/i }).click()
    await page.getByText(/пропустить/i).click()
    await page.getByRole('button', { name: /продолжить без входа/i }).click()
    await expect(page).toHaveURL('/')
  })
})
