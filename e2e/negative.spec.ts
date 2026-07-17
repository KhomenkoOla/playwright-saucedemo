import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../data/users';

test('Locked out user cannot log in', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(users.locked.username, users.locked.password);

  await expect(loginPage.errorMessage()).toContainText(
    'Sorry, this user has been locked out.'
  );
});