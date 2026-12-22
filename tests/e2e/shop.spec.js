import { test, expect } from "@playwright/test";
test("каталог, поиск, категория, сортировка, пагинация и избранное", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/catalog");
  await expect(page.locator("article")).toHaveCount(6);
  await page.getByRole("button", { name: "Go to page 2" }).click();
  await expect(page).toHaveURL(/page=2/);
  await page
    .getByRole("searchbox", { name: "Поиск по названию" })
    .fill("РАМЕН");
  await expect(page.locator("article")).toHaveCount(2);
  await page.getByRole("combobox", { name: "Сортировка" }).click();
  await page.getByRole("option", { name: "Сначала дороже" }).click();
  await expect(page.locator("article").first()).toContainText("Рамен иэкэй");
  await page
    .getByRole("button", { name: "В избранное: Рамен иэкэй", exact: true })
    .click();
  await page.getByRole("button", { name: "Сбросить фильтры" }).click();
  await page.getByRole("checkbox", { name: "Избранное", exact: true }).click();
  await expect(
    page.getByRole("checkbox", { name: "Избранное", exact: true }),
  ).toBeChecked();
  await expect(page.locator("article")).toHaveCount(1);
  await page.reload();
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByRole("button", { name: "Сбросить фильтры" }).click();
  await page.getByRole("combobox", { name: "Категория" }).click();
  await page.getByRole("option", { name: "Еда", exact: true }).click();
  await expect(page.locator("article")).toHaveCount(3);
  await page.getByRole("searchbox").fill("ничего нет");
  await expect(
    page.getByText("Ничего не найдено.", { exact: false }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("корзина, промокод, сохранение, черновик и успешная заявка", async ({
  page,
}) => {
  await page.goto("/catalog/8");
  await page.getByRole("button", { name: "В корзину", exact: true }).click();
  await page.getByRole("link", { name: "Корзина: 1", exact: true }).click();
  await page
    .getByRole("button", { name: "Увеличить количество: Десерт с матчей" })
    .click();
  await page.getByRole("textbox", { name: "Промокод" }).fill("FUJI15");
  await page.getByRole("button", { name: "Применить", exact: true }).click();
  await expect(page.locator(".summary-total")).toContainText("765");
  await page.reload();
  await expect(page.locator(".summary-total")).toContainText("765");
  await page
    .getByRole("link", { name: "Оформить заявку", exact: true })
    .click();
  await page.getByRole("button", { name: "Подготовить заявку" }).click();
  await expect(page.getByText("Укажи имя от 2 до 80 символов.")).toBeVisible();
  await page
    .getByRole("textbox", { name: "Имя" })
    .fill("Тестовый пользователь");
  await page.getByRole("textbox", { name: "E-mail" }).fill("test@example.com");
  await page
    .getByRole("textbox", { name: "Телефон" })
    .fill("+7 (999) 123-45-67");
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Имя" })).toHaveValue(
    "Тестовый пользователь",
  );
  await page.getByRole("checkbox", { name: "Согласен на обработку" }).check();
  await page.getByRole("button", { name: "Подготовить заявку" }).click();
  await expect(page.getByText(/Заявка подготовлена на/)).toContainText("765");
  expect(
    await page.evaluate(() => localStorage.getItem("kr5_order_draft")),
  ).toBeNull();
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Имя" })).toHaveValue("");
});
test("несуществующие маршруты и товары, недоступный товар, прямой заказ", async ({
  page,
}) => {
  await page.goto("/unknown-page");
  await expect(
    page.getByRole("heading", { name: "Страница не найдена" }),
  ).toBeVisible();
  await page.goto("/catalog/999");
  await expect(
    page.getByText("Товар не найден.", { exact: false }),
  ).toBeVisible();
  await page.goto("/catalog/5");
  await expect(page.getByRole("button", { name: "В корзину" })).toBeDisabled();
  await page.goto("/catalog/1");
  await page.getByRole("link", { name: "Оформить заявку" }).click();
  await expect(
    page.getByRole("combobox", { name: "Фотография" }),
  ).toContainText("Трое котят");
});
test("ошибка API и повторная загрузка", async ({ page }) => {
  await page.route("**/products.json", (route) =>
    route.fulfill({ status: 503, body: "unavailable" }),
  );
  await page.goto("/catalog");
  await expect(page.getByRole("alert")).toContainText("503");
  await page.unroute("**/products.json");
  await page.getByRole("button", { name: "Повторить" }).click();
  await expect(page.locator("article")).toHaveCount(6);
});
test("повреждённое хранилище и мобильная вёрстка основных страниц", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("kr5_cart", "{broken");
    localStorage.setItem("kr5_favorites", "null");
    localStorage.setItem("kr5_order_draft", '{"name":42}');
  });
  await page.setViewportSize({ width: 375, height: 812 });
  for (const route of [
    "/",
    "/catalog",
    "/catalog/1",
    "/cart",
    "/order",
    "/missing",
  ]) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      )
      .toBe(true);
  }
  await expect(page.getByRole("link", { name: "Корзина: 0" })).toBeVisible();
  await page.getByRole("button", { name: "Переключить тему" }).click();
  await page.reload();
  expect(
    await page.evaluate(() => JSON.parse(localStorage.getItem("kr5_theme"))),
  ).toBe("dark");
});
