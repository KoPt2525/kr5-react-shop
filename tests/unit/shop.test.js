import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  getVisibleProducts,
  getEffectivePrice,
} from "../../src/utils/productUtils.js";
import {
  getCartLines,
  getCartTotals,
  isCart,
} from "../../src/utils/cartUtils.js";
import {
  emptyForm,
  sanitizeDraft,
  validateForm,
} from "../../src/utils/formValidation.js";
const products = JSON.parse(
  readFileSync(new URL("../../public/products.json", import.meta.url)),
);
test("поиск, категория, наличие и сортировка работают вместе и не меняют исходный массив", () => {
  const before = products.map((p) => p.id);
  const result = getVisibleProducts(products, {
    search: " РАМЕН ",
    category: "food",
    available: true,
    sort: "price-desc",
  });
  assert.deepEqual(
    result.map((p) => p.id),
    [7, 6],
  );
  assert.deepEqual(
    products.map((p) => p.id),
    before,
  );
  assert.equal(
    getVisibleProducts(products, { search: "неизвестный" }).length,
    0,
  );
});
test("корзина учитывает скидку товара, количество и промокод без двойного округления", () => {
  const lines = getCartLines(
    [
      { productId: 8, quantity: 2 },
      { productId: 1, quantity: 1 },
      { productId: 5, quantity: 1 },
      { productId: 999, quantity: 1 },
    ],
    products,
  );
  assert.equal(getEffectivePrice(products.find((p) => p.id === 8)), 450);
  assert.deepEqual(getCartTotals(lines, "FUJI15"), {
    subtotal: 1800,
    discount: 270,
    total: 1530,
    count: 3,
  });
  assert.equal(getCartTotals(lines, "toString").discount, 0);
});
test("повреждённые корзины и повторяющиеся позиции отклоняются", () => {
  for (const value of [
    null,
    {},
    [null],
    [{ productId: 1, quantity: -1 }],
    [
      { productId: 1, quantity: 1 },
      { productId: 1, quantity: 2 },
    ],
  ])
    assert.equal(isCart(value), false);
  assert.equal(isCart([{ productId: 1, quantity: 99 }]), true);
});
test("форма принимает корректный заказ и проверяет телефон, товар, количество и согласие", () => {
  const good = {
    ...emptyForm,
    name: "Алексей",
    email: "test@example.com",
    phone: "+7 (999) 123-45-67",
    productId: "1",
    consent: true,
  };
  assert.deepEqual(validateForm(good, { products }), {});
  const bad = validateForm(
    { ...good, phone: "123", productId: "5", quantity: "1.2", consent: false },
    { products },
  );
  assert.deepEqual(Object.keys(bad).sort(), [
    "consent",
    "phone",
    "productId",
    "quantity",
  ]);
  assert.deepEqual(
    validateForm(
      { ...good, productId: "", quantity: "" },
      { products, hasCart: true },
    ),
    {},
  );
});
test("восстановление черновика не пропускает поля с неверным типом", () => {
  assert.deepEqual(
    sanitizeDraft({ name: 123, consent: "yes", email: "saved@example.com" }),
    { ...emptyForm, email: "saved@example.com" },
  );
});
