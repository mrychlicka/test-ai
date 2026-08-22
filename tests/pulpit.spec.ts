import {test, expect} from '@playwright/test';

test.describe('User login to Demobank', () => {
    test.describe.configure({retries: 2});
    test('Wejscie do pulpitu z poprawnymi danymi', async ({ page }) => {
        await page.goto('https://demo-bank.vercel.app/');
        await page.getByTestId('login-input').fill('testerLO');
        await page.getByTestId('password-input').fill('10987654');
        await page.getByTestId('login-button').click();

        await page.locator('#widget_1_transfer_receiver').selectOption('2');
        await page.locator('#widget_1_transfer_amount').fill('120');
        await page.locator('#widget_1_transfer_title').fill('Zwrot środków');
        await page.getByRole('button', { name: 'wykonaj' }).click();
        await expect(page.getByText('Przelew wykonany', { exact: true })).toBeVisible();
});

    test('Successfull mobile top-up', async ({ page }) => {
        await page.goto('https://demo-bank.vercel.app/');
        // await page.getByTestId('login-input').click();
        await page.getByTestId('login-input').fill('testtest');
        // await page.getByTestId('password-input').click();
        await page.getByTestId('password-input').fill('12345678');
        await page.getByTestId('login-button').click();
        await page.locator('#widget_1_topup_receiver').selectOption('500 xxx xxx');
        // await page.locator('#widget_1_topup_amount').click();
        await page.locator('#widget_1_topup_amount').fill('25');
        await page.locator('#uniform-widget_1_topup_agreement > span').click();
        // await page.locator('#widget_1_topup_amount').click();
        // await page.locator('#widget_1_topup_amount').click();
        // await page.locator('#widget_1_topup_amount').click();
        // await page.locator('#widget_1_topup_amount').fill('25');
        await page.getByRole('button', { name: 'doładuj telefon' }).click();
        await page.getByTestId('close-button').click();
        await expect(page.getByRole('link', { name: 'Doładowanie wykonane! 25,' })).toBeVisible();
    });

});
