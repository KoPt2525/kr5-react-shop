import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, Chip, Typography } from "@mui/material";
import { getProductById } from "../api/productsApi";
import { useShop } from "../context/ShopContext";
import { formatPrice, getEffectivePrice } from "../utils/productUtils";
import LoadState from "../components/LoadState";
export default function ProductPage() {
  const { productId } = useParams();
  return <ProductDetails key={productId} productId={productId} />;
}
function ProductDetails({ productId }) {
  const { addToCart, favorites, toggleFavorite } = useShop();
  const [state, setState] = useState({
    product: null,
    isLoading: true,
    error: "",
  });
  const [reloadKey, setReloadKey] = useState(0);
  const reload = () => {
    setState({ product: null, isLoading: true, error: "" });
    setReloadKey((key) => key + 1);
  };
  useEffect(() => {
    const controller = new AbortController();
    getProductById(productId, { signal: controller.signal })
      .then((product) => {
        if (!controller.signal.aborted)
          setState({ product, isLoading: false, error: "" });
      })
      .catch((err) => {
        if (!controller.signal.aborted && err.name !== "AbortError")
          setState({ product: null, isLoading: false, error: err.message });
      });
    return () => controller.abort();
  }, [productId, reloadKey]);
  const { product, isLoading, error } = state;
  if (isLoading || error)
    return <LoadState isLoading={isLoading} error={error} reload={reload} />;
  if (!product)
    return (
      <Alert severity="info">
        Товар не найден. <Link to="/catalog">Вернуться в каталог</Link>
      </Alert>
    );
  return (
    <>
      <Button component={Link} to="/catalog" sx={{ mb: 3 }}>
        ← Назад в каталог
      </Button>
      <div className="product-detail">
        <img
          className="detail-image"
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.alt}
        />
        <div className="detail-info">
          <p className="eyebrow">{product.location}</p>
          <Typography component="h1" variant="h2">
            {product.title}
          </Typography>
          <Chip label={product.categoryLabel} sx={{ my: 2 }} />
          <Typography color="text.secondary">
            {product.fullDescription}
          </Typography>
          <p>Рейтинг: ★ {product.rating.toFixed(1)} / 5</p>
          <p>{product.isAvailable ? "Тираж доступен" : "Тираж распродан"}</p>
          <div className="price-row">
            <strong>{formatPrice(getEffectivePrice(product))}</strong>
            {product.discountPercent > 0 && (
              <del>{formatPrice(product.price)}</del>
            )}
          </div>
          <div className="detail-actions">
            <Button
              variant="contained"
              disabled={!product.isAvailable}
              onClick={() => addToCart(product)}
            >
              В корзину
            </Button>
            <Button
              variant="outlined"
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={favorites.includes(product.id)}
            >
              {favorites.includes(product.id) ? "В избранном" : "В избранное"}
            </Button>
            {product.isAvailable && (
              <Button component={Link} to={`/order?product=${product.id}`}>
                Оформить заявку
              </Button>
            )}
          </div>
          <Typography variant="body2" color="text.secondary">
            Цифровая фотография. Заявка в этом учебном проекте подготавливается
            локально.
          </Typography>
        </div>
      </div>
    </>
  );
}
