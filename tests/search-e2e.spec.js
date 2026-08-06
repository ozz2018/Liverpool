// tests/search-e2e.spec.js
const { test, expect } = require('@playwright/test');
const { SearchResultsPage } = require('../src/pages/SearchResultsPage'); // <- Revisa la ruta

test('E2E Search, Network Validation & Bonus Checks', async ({ page }) => {
  const searchPage = new SearchResultsPage(page);
  
  await searchPage.navigate();
  await searchPage.searchProduct('playstation 5'); // <- Debe llamar al método que ahora tiene el try/catch
  
  const products = await searchPage.getFirstFiveProductsFromUI();
  expect(products.length).toBeGreaterThan(0);
});