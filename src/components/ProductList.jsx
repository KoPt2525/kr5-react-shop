import { Alert } from "@mui/material";
import ProductCard from "./ProductCard";
export default function ProductList({ products }) {
  if (!products.length)
    return (
      <Alert severity="info">
        Ничего не найдено. Измени запрос или сбрось фильтры.
      </Alert>
    );
  return (
    <div className="products-grid">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 3} />
      ))}
    </div>
  );
}
