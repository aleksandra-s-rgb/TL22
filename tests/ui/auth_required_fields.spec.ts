import { expect, test } from '@playwright/test'

test('sign-in form requires login and password', async ({ page }) => {
  await page.goto('https://fe-delivery.tallinn-learning.ee/signin')

  const loginField = page.getByTestId('username-input')
  const passwordField = page.getByTestId('password-input')

  await expect(loginField).toBeVisible()
  await expect(passwordField).toBeVisible()
  await expect(loginField).toHaveAttribute('required', '')
  await expect(passwordField).toHaveAttribute('required', '')

  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(loginField).toHaveJSProperty('validity.valid', false)
  await expect(passwordField).toHaveJSProperty('validity.valid', false)
  await expect(page).toHaveURL('https://fe-delivery.tallinn-learning.ee/signin')
})

test('signs in with a mocked authorization response', async ({ page }) => {
  await page.route(
    'https://backend.tallinn-learning.ee/login/student',
    (route) =>
      route.fulfill({
        status: 200,
        contentType: 'text/plain',
        body: 'mock-jwt-token',
      }),
  )

  await page.goto('https://fe-delivery.tallinn-learning.ee/signin')
  await page.getByTestId('username-input').fill('mock-student')
  await page.getByTestId('password-input').fill('mock-password')
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page).toHaveURL('https://fe-delivery.tallinn-learning.ee/')
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('jwt')))
    .toBe('mock-jwt-token')
})
