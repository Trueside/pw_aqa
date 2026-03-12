import { test } from '#/_core/factories/page.factory.js';

test('Test Case 1: Register User', async ({ pages }) => {
  const homePage = pages.home()
  // const header = pages.header()

  await homePage.open()
});