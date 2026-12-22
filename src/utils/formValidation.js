export const emptyForm = {
  name: "",
  email: "",
  phone: "",
  productId: "",
  quantity: "1",
  message: "",
  consent: false,
};
export function sanitizeDraft(value) {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return { ...emptyForm };
  return Object.fromEntries(
    Object.entries(emptyForm).map(([key, fallback]) => [
      key,
      typeof value[key] === typeof fallback ? value[key] : fallback,
    ]),
  );
}
export function validateForm(data, { products = [], hasCart = false } = {}) {
  const errors = {};
  if (data.name.trim().length < 2 || data.name.trim().length > 80)
    errors.name = "Укажи имя от 2 до 80 символов.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "Укажи e-mail, например name@example.com.";
  if (!/^[78]\d{10}$/.test(data.phone.replace(/\D/g, "")))
    errors.phone = "Нужен российский номер: +7 или 8 и ещё 10 цифр.";
  if (
    !hasCart &&
    !products.some((p) => p.id === Number(data.productId) && p.isAvailable)
  )
    errors.productId =
      "Выбери доступную фотографию или добавь товары в корзину.";
  if (
    !hasCart &&
    (!/^\d+$/.test(data.quantity) ||
      Number(data.quantity) < 1 ||
      Number(data.quantity) > 99)
  )
    errors.quantity = "Количество должно быть от 1 до 99.";
  if (data.message.length > 1000)
    errors.message = "Комментарий должен быть не длиннее 1000 символов.";
  if (!data.consent)
    errors.consent = "Подтверди согласие на обработку данных заявки.";
  return errors;
}
