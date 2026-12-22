import { getEffectivePrice } from "./productUtils.js";
export const promoCodes = { JAPAN10: 10, FUJI15: 15 };
export const isCart = (value) =>
  Array.isArray(value) &&
  value.every(
    (item) =>
      item &&
      Number.isSafeInteger(item.productId) &&
      item.productId > 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1 &&
      item.quantity <= 99,
  ) &&
  new Set(value.map((item) => item.productId)).size === value.length;
export function getCartLines(cart, products) {
  return cart.flatMap((item) => {
    const product = products.find(
      (p) => p.id === item.productId && p.isAvailable,
    );
    return product
      ? [
          {
            product,
            quantity: item.quantity,
            total: getEffectivePrice(product) * item.quantity,
          },
        ]
      : [];
  });
}
export function getCartTotals(lines, promo = "") {
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const discount = Math.round(
    (subtotal * (Object.hasOwn(promoCodes, promo) ? promoCodes[promo] : 0)) /
      100,
  );
  return {
    subtotal,
    discount,
    total: subtotal - discount,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
  };
}
