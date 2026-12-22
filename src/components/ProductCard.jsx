import {
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  IconButton,
  Typography,
} from "@mui/material";
import Favorite from "@mui/icons-material/Favorite";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import AddShoppingCart from "@mui/icons-material/AddShoppingCart";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { formatPrice, getEffectivePrice } from "../utils/productUtils";
export default function ProductCard({ product, priority = false }) {
  const { addToCart, favorites, toggleFavorite } = useShop();
  const favorite = favorites.includes(product.id);
  return (
    <Card className="product-card" component="article">
      <div className="product-image-wrap">
        <Link to={`/catalog/${product.id}`} tabIndex={-1} aria-hidden="true">
          <img
            className="product-image"
            src={`${import.meta.env.BASE_URL}${product.image}`}
            srcSet={`${import.meta.env.BASE_URL}${product.imageSmall} 400w, ${import.meta.env.BASE_URL}${product.image} 1000w`}
            sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
            alt={product.alt}
            loading={priority ? "eager" : "lazy"}
          />
        </Link>
        {product.badgeText && (
          <Chip
            className="product-badge"
            size="small"
            color={product.discountPercent ? "secondary" : "primary"}
            label={product.badgeText}
          />
        )}
        <IconButton
          className="favorite-button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={`${favorite ? "Убрать из избранного" : "В избранное"}: ${product.title}`}
          aria-pressed={favorite}
        >
          {favorite ? <Favorite color="secondary" /> : <FavoriteBorder />}
        </IconButton>
      </div>
      <CardContent className="product-content">
        <Typography variant="caption" color="text.secondary">
          {product.categoryLabel} · {product.location}
        </Typography>
        <Typography component="h3" variant="h3" sx={{ my: 1 }}>
          <Link to={`/catalog/${product.id}`} className="product-title">
            {product.title}
          </Link>
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product.description}
        </Typography>
        <div className="price-row">
          <strong>{formatPrice(getEffectivePrice(product))}</strong>
          {product.discountPercent > 0 && (
            <del>{formatPrice(product.price)}</del>
          )}
          <span
            className="rating"
            aria-label={`Рейтинг ${product.rating} из 5`}
          >
            ★ {product.rating.toFixed(1)}
          </span>
        </div>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<AddShoppingCart />}
          disabled={!product.isAvailable}
          onClick={() => addToCart(product)}
        >
          {product.isAvailable ? "В корзину" : "Тираж распродан"}
        </Button>
      </CardActions>
    </Card>
  );
}
