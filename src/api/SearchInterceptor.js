// src/api/SearchInterceptor.js
class SearchInterceptor {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async captureSearchResults(action) {
    // Escuchamos la respuesta de la API GraphQL/REST de Liverpool
    const responsePromise = this.page.waitForResponse(
      (res) => (res.url().includes('/appData/s') || res.url().includes('/search')) && res.status() === 200,
      { timeout: 15000 }
    ).catch(() => null);

    await action();

    const response = await responsePromise;
    if (!response) return [];

    try {
      const json = await response.json();
      return this.parseProducts(json);
    } catch (e) {
      console.warn('No se pudo parsear el JSON de la respuesta:', e);
      return [];
    }
  }

  parseProducts(data) {
    const records = data?.contents?.[0]?.mainContent?.[0]?.contents?.[0]?.records || [];
    return records.map(item => {
      const title = item.productDisplayName?.[0] || '';
      const price = item.skuListPrice?.[0] || item.listPrice?.[0] || 0;
      return {
        name: title.trim(),
        price: typeof price === 'number' ? price : parseFloat(price)
      };
    });
  }
}

module.exports = { SearchInterceptor };