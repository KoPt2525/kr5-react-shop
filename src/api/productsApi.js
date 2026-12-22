const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;
export async function requestJson(url, { signal } = {}) {
  const response = await fetch(url, { signal });
  if (!response.ok)
    throw new Error(`Не удалось загрузить каталог (HTTP ${response.status}).`);
  try {
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Сервер вернул некорректный JSON.");
  }
}
export async function getProducts(options) {
  const data = await requestJson(PRODUCTS_URL, options);
  if (
    !Array.isArray(data) ||
    !data.every(
      (p) =>
        p &&
        Number.isSafeInteger(p.id) &&
        p.id > 0 &&
        typeof p.title === "string" &&
        typeof p.category === "string" &&
        Number.isFinite(p.price) &&
        p.price >= 0 &&
        Number.isFinite(p.discountPercent) &&
        p.discountPercent >= 0 &&
        p.discountPercent <= 100 &&
        typeof p.isAvailable === "boolean" &&
        typeof p.image === "string" &&
        Number.isFinite(p.rating) &&
        p.rating >= 0 &&
        p.rating <= 5 &&
        [
          "imageSmall",
          "alt",
          "categoryLabel",
          "description",
          "fullDescription",
          "location",
        ].every((key) => typeof p[key] === "string"),
    ) ||
    new Set(data.map((p) => p.id)).size !== data.length
  )
    throw new Error("Данные каталога имеют неверную структуру.");
  return data;
}
export async function getProductById(productId, options) {
  if (!/^\d+$/.test(String(productId))) return null;
  const products = await getProducts(options);
  return products.find((p) => p.id === Number(productId)) || null;
}
