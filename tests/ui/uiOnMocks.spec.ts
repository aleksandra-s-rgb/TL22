import { expect, test } from '@playwright/test'
import { faker } from '@faker-js/faker/locale/en'
import { LoginPage } from '../../pom/pages/LoginPage'
import { OrderPage } from '../../pom/pages/OrderPage'

const beUrl = 'https://backend.tallinn-learning.ee'
const tempJWT =
  'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ1c2VyLXFhYS1hbGwiLCJleHAiOjE3OTU4ODcyNzcsImlhdCI6MTc5NTg2OTI3N30.YWyxMAix7zpn7UkDXa1iXrALmH9Qhhoht1hO_lnd6sshiTk-OUbPf6H-pBfcQeIFwxZ1zUcH_jHaJFHTl-yBzA'
const createdOrderResponse =
{
  status : 'OPEN', courierId : null,
  customerName : 'test',
  customerPhone : '1534564544',
  comment : 'comment',
  id : 21274
}


test.describe('All tests TL_22', async () => {
  test('TL-22.1 mocked signIn test', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const orderPage = new OrderPage(page)
    await loginPage.open()
    await loginPage.usernameField.fill(faker.lorem.word(10))
    await loginPage.passwordField.fill(faker.lorem.word(10))
    await page.route(`${beUrl}/login/student`, async (route)=>{
      await route.fulfill({
        status: 200,
        body: tempJWT
      })
    })
    await loginPage.signInButton.click()
    await orderPage.statusButton.checkVisible(true)
  })

  test('TL-22.2 mocked create order test', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const orderPage = new OrderPage(page)
    await loginPage.open()
    await loginPage.usernameField.fill(faker.lorem.word(10))
    await loginPage.passwordField.fill(faker.lorem.word(10))
    await page.route(`${beUrl}/login/student`, async (route) => {
      await route.fulfill({
        status: 200,
        body: tempJWT,
      })
    })
    await loginPage.signInButton.click()
    await orderPage.statusButton.checkVisible(true)

    await orderPage.usernameField.fill(faker.lorem.word(10))
    await orderPage.phoneField.fill(faker.lorem.word(10))
    await orderPage.commentField.fill(faker.lorem.word(10))
    await page.route(`${beUrl}/orders**`, async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 200,
          body: JSON.stringify(createdOrderResponse),
        })
      } else if (route.request().method() === 'GET') {

      } else {
        await route.abort()
      }
    })
    await orderPage.orderButton.click()
    const innerText = await orderPage.notificationPopupText.innerText()
    expect(innerText.includes(String(createdOrderResponse.id))).toBeTruthy()
  })

  test('TL-22.3 mocked find order test', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const orderPage = new OrderPage(page)
    await loginPage.open()
    await loginPage.usernameField.fill(faker.lorem.word(10))
    await loginPage.passwordField.fill(faker.lorem.word(10))
    await page.route(`${beUrl}/login/student`, async (route) => {
      await route.fulfill({
        status: 200,
        body: tempJWT,
      })
    })
    await loginPage.signInButton.click()
    await orderPage.statusButton.checkVisible(true)

    await orderPage.usernameField.fill(faker.lorem.word(10))
    await orderPage.phoneField.fill(faker.lorem.word(10))
    await orderPage.commentField.fill(faker.lorem.word(10))
    await page.route(`${beUrl}/orders**`, async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 200,
          body: JSON.stringify(createdOrderResponse),
        })
      } else if (route.request().method() === 'GET') {
        await route.fulfill({
          status: 200,
          body: JSON.stringify(createdOrderResponse),
        })
      } else {
        await route.abort()
      }
    })
    await orderPage.orderButton.click()
    const innerText = await orderPage.notificationPopupText.innerText()
    expect(innerText.includes(String(createdOrderResponse.id))).toBeTruthy()

    await orderPage.closeOrderPopupButton.click()
    await orderPage.statusButton.click()
    await orderPage.statusInput.fill(createdOrderResponse.id)
    await orderPage.trackButton.click()
    await expect(page.locator('.order-details')).toBeVisible()
  })

})
