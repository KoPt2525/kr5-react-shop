import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Alert,
  Button,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";
import DeleteOutline from "@mui/icons-material/DeleteOutlineOutlined";
import { useShop } from "../context/ShopContext";
import { formatPrice, getEffectivePrice } from "../utils/productUtils";
import { promoCodes } from "../utils/cartUtils";
import LoadState from "../components/LoadState";
export default function CartPage() {
  const {
    lines,
    totals,
    promo,
    setPromo,
    setQuantity,
    removeFromCart,
    clearCart,
    isLoading,
    error,
    reload,
  } = useShop();
  const [code, setCode] = useState(promo);
  const [promoError, setPromoError] = useState("");
  function applyPromo(e) {
    e.preventDefault();
    const value = code.trim().toUpperCase();
    if (Object.hasOwn(promoCodes, value)) {
      setPromo(value);
      setPromoError("");
    } else setPromoError("Промокод не найден. Попробуй JAPAN10 или FUJI15.");
  }
  return (
    <>
      <div className="page-heading">
        <Typography component="h1" variant="h2">
          Твоя корзина
        </Typography>
        {lines.length > 0 && (
          <Button onClick={clearCart}>Очистить корзину</Button>
        )}
      </div>
      <LoadState isLoading={isLoading} error={error} reload={reload} />
      {!isLoading &&
        !error &&
        (!lines.length ? (
          <Alert severity="info">
            Пока здесь пусто. <Link to="/catalog">Выбрать фотографии</Link>
          </Alert>
        ) : (
          <div className="cart-layout">
            <div className="cart-lines">
              {lines.map(({ product, quantity, total }) => (
                <Paper
                  key={product.id}
                  className="cart-line"
                  variant="outlined"
                >
                  <Link to={`/catalog/${product.id}`}>
                    <img
                      src={`${import.meta.env.BASE_URL}${product.imageSmall}`}
                      alt={product.alt}
                    />
                  </Link>
                  <div className="cart-line-info">
                    <Link
                      className="product-title"
                      to={`/catalog/${product.id}`}
                    >
                      {product.title}
                    </Link>
                    <p>{formatPrice(getEffectivePrice(product))} за фото</p>
                    <div className="quantity">
                      <IconButton
                        size="small"
                        onClick={() => setQuantity(product.id, quantity - 1)}
                        disabled={quantity <= 1}
                        aria-label={`Уменьшить количество: ${product.title}`}
                      >
                        <Remove />
                      </IconButton>
                      <span aria-label={`Количество: ${product.title}`}>
                        {quantity}
                      </span>
                      <IconButton
                        size="small"
                        onClick={() => setQuantity(product.id, quantity + 1)}
                        disabled={quantity >= 99}
                        aria-label={`Увеличить количество: ${product.title}`}
                      >
                        <Add />
                      </IconButton>
                    </div>
                  </div>
                  <div className="cart-line-total">
                    <strong>{formatPrice(total)}</strong>
                    <IconButton
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Удалить: ${product.title}`}
                    >
                      <DeleteOutline />
                    </IconButton>
                  </div>
                </Paper>
              ))}
            </div>
            <Paper variant="outlined" className="cart-summary">
              <Typography component="h2" variant="h3">
                Сумма заказа
              </Typography>
              <dl>
                <div>
                  <dt>Фотографии ({totals.count})</dt>
                  <dd>{formatPrice(totals.subtotal)}</dd>
                </div>
                <div>
                  <dt>Скидка по промокоду</dt>
                  <dd>−{formatPrice(totals.discount)}</dd>
                </div>
                <div className="summary-total">
                  <dt>Итого</dt>
                  <dd>{formatPrice(totals.total)}</dd>
                </div>
              </dl>
              <form onSubmit={applyPromo}>
                <TextField
                  label="Промокод"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  error={Boolean(promoError)}
                  helperText={promoError || "JAPAN10 — 10%, FUJI15 — 15%"}
                  fullWidth
                />
                <Button type="submit" sx={{ my: 1 }}>
                  Применить
                </Button>
              </form>
              {promo && (
                <Alert
                  severity="success"
                  action={
                    <Button
                      color="inherit"
                      onClick={() => {
                        setPromo("");
                        setCode("");
                      }}
                    >
                      Убрать
                    </Button>
                  }
                >
                  {promo} применён
                </Alert>
              )}
              <Button
                component={Link}
                to="/order?cart=1"
                fullWidth
                variant="contained"
                sx={{ mt: 2 }}
              >
                Оформить заявку
              </Button>
            </Paper>
          </div>
        ))}
    </>
  );
}
