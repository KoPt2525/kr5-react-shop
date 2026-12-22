import { useEffect, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Alert,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Paper,
  Typography,
} from "@mui/material";
import FormField from "../components/FormField";
import LoadState from "../components/LoadState";
import { useShop } from "../context/ShopContext";
import {
  emptyForm,
  sanitizeDraft,
  validateForm,
} from "../utils/formValidation";
import { readStorage, removeStorage, writeStorage } from "../utils/storage";
import { formatPrice, getEffectivePrice } from "../utils/productUtils";
export default function OrderPage() {
  const [params] = useSearchParams();
  return (
    <OrderForm
      key={params.toString()}
      requestedProduct={params.get("product")}
      useCart={params.get("cart") === "1"}
    />
  );
}
function OrderForm({ requestedProduct, useCart }) {
  const { products, lines, totals, isLoading, error, reload } = useShop();
  const hasCart = useCart && lines.length > 0;
  const [formData, setFormData] = useState(() => ({
    ...sanitizeDraft(readStorage("kr5_order_draft", {})),
    ...(requestedProduct ? { productId: requestedProduct } : {}),
  }));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState("");
  const [storageError, setStorageError] = useState("");
  const successRef = useRef(null);
  useEffect(() => {
    if (success) {
      successRef.current?.focus();
      return;
    }
    if (Object.keys(emptyForm).some((key) => formData[key] !== emptyForm[key]))
      writeStorage("kr5_order_draft", formData);
  }, [formData, success]);
  function change(e) {
    const { name, type, value, checked } = e.target;
    const next = { ...formData, [name]: type === "checkbox" ? checked : value };
    setFormData(next);
    setSuccess("");
    if (submitted) setErrors(validateForm(next, { products, hasCart }));
  }
  function submit(e) {
    e.preventDefault();
    const validation = validateForm(formData, { products, hasCart });
    setSubmitted(true);
    setErrors(validation);
    if (Object.keys(validation).length) {
      document.getElementById(`order-${Object.keys(validation)[0]}`)?.focus();
      return;
    }
    const selected = products.find((p) => p.id === Number(formData.productId));
    const total = hasCart
      ? totals.total
      : getEffectivePrice(selected) * Number(formData.quantity);
    setSuccess(
      `Заявка подготовлена на ${formatPrice(total)}. Это демонстрация: данные не отправлены на сервер и оплата не списана.`,
    );
    if (!removeStorage("kr5_order_draft"))
      setStorageError("Браузер не разрешил удалить сохранённый черновик.");
    setFormData({ ...emptyForm });
    setErrors({});
    setSubmitted(false);
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Последний шаг</p>
          <Typography component="h1" variant="h2">
            Заявка на фотографии
          </Typography>
        </div>
      </div>
      <LoadState isLoading={isLoading} error={error} reload={reload} />
      {!isLoading && !error && (
        <div className="order-layout">
          <Paper
            component="form"
            variant="outlined"
            className="order-form"
            noValidate
            onSubmit={submit}
          >
            {success && (
              <Alert
                severity="success"
                tabIndex={-1}
                ref={successRef}
                sx={{ mb: 3 }}
              >
                {success}
              </Alert>
            )}
            {storageError && <Alert severity="warning">{storageError}</Alert>}
            <Typography component="h2" variant="h3" sx={{ mb: 3 }}>
              Контактные данные
            </Typography>
            <FormField
              name="name"
              label="Имя"
              value={formData.name}
              error={errors.name}
              onChange={change}
              autoComplete="name"
              required
            />
            <FormField
              name="email"
              label="E-mail"
              type="email"
              value={formData.email}
              error={errors.email}
              onChange={change}
              autoComplete="email"
              required
            />
            <FormField
              name="phone"
              label="Телефон"
              type="tel"
              value={formData.phone}
              error={errors.phone}
              onChange={change}
              autoComplete="tel"
              placeholder="+7 (999) 123-45-67"
              required
            />
            {!hasCart && (
              <>
                <FormField
                  name="productId"
                  label="Фотография"
                  value={
                    products.some(
                      (p) =>
                        String(p.id) === formData.productId && p.isAvailable,
                    )
                      ? formData.productId
                      : ""
                  }
                  error={errors.productId}
                  onChange={change}
                  select
                  required
                >
                  <MenuItem value="">Выбери фотографию</MenuItem>
                  {products
                    .filter((p) => p.isAvailable)
                    .map((p) => (
                      <MenuItem key={p.id} value={String(p.id)}>
                        {p.title} — {formatPrice(getEffectivePrice(p))}
                      </MenuItem>
                    ))}
                </FormField>
                <FormField
                  name="quantity"
                  label="Количество"
                  type="number"
                  value={formData.quantity}
                  error={errors.quantity}
                  onChange={change}
                  slotProps={{ htmlInput: { min: 1, max: 99 } }}
                  required
                />
              </>
            )}
            <FormField
              name="message"
              label="Комментарий"
              value={formData.message}
              error={errors.message}
              onChange={change}
              multiline
              minRows={3}
            />
            <FormControlLabel
              control={
                <Checkbox
                  id="order-consent"
                  name="consent"
                  checked={formData.consent}
                  onChange={change}
                  slotProps={{
                    input: {
                      "aria-describedby": errors.consent
                        ? "consent-error"
                        : undefined,
                    },
                  }}
                />
              }
              label="Согласен на обработку данных этой заявки"
            />
            {errors.consent && (
              <Typography id="consent-error" color="error" variant="body2">
                {errors.consent}
              </Typography>
            )}
            <div className="form-actions">
              <Button variant="contained" type="submit">
                Подготовить заявку
              </Button>
              <Button
                onClick={() => {
                  setFormData({ ...emptyForm });
                  setErrors({});
                  setSuccess("");
                  setSubmitted(false);
                  removeStorage("kr5_order_draft");
                }}
              >
                Очистить форму
              </Button>
            </div>
          </Paper>
          <aside className="order-aside">
            {hasCart ? (
              <>
                <Typography component="h2" variant="h3">
                  Из корзины
                </Typography>
                {lines.map(({ product, quantity }) => (
                  <p key={product.id}>
                    {product.title} × {quantity}
                  </p>
                ))}
                <strong>Итого: {formatPrice(totals.total)}</strong>
                <p>
                  <Link to="/cart">Изменить корзину</Link>
                </p>
              </>
            ) : (
              <>
                <Typography component="h2" variant="h3">
                  О цифровой коллекции
                </Typography>
                <p>Выбери фотографию в форме или собери заказ в корзине.</p>
              </>
            )}
            <Alert severity="info" sx={{ mt: 3 }}>
              Учебная заявка без отправки на сервер. Черновик сохраняется только
              в этом браузере и удаляется после успешной подготовки.
            </Alert>
            {useCart && !hasCart && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                Корзина пуста. Выбери фотографию в форме.
              </Alert>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
