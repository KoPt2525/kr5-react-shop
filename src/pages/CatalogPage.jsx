import { Pagination, Typography } from "@mui/material";
import { useSearchParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { categories, getVisibleProducts } from "../utils/productUtils";
import CatalogControls from "../components/CatalogControls";
import ProductList from "../components/ProductList";
import LoadState from "../components/LoadState";
const PAGE_SIZE = 6;
export default function CatalogPage() {
  const { products, isLoading, error, reload, favorites } = useShop();
  const [params, setParams] = useSearchParams();
  const filters = {
    search: params.get("q") || "",
    category: Object.hasOwn(categories, params.get("category"))
      ? params.get("category")
      : "all",
    sort: ["price-asc", "price-desc", "title", "rating"].includes(
      params.get("sort"),
    )
      ? params.get("sort")
      : "default",
    available: params.get("available") === "1",
    favoritesOnly: params.get("favorites") === "1",
    favorites,
  };
  const visibleProducts = getVisibleProducts(products, filters);
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / PAGE_SIZE));
  const page = Math.min(
    pageCount,
    Math.max(1, Number.parseInt(params.get("page"), 10) || 1),
  );
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value && value !== "all" && value !== "default") next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    setParams(next, { replace: key === "q" });
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Коллекция из поездки</p>
          <Typography variant="h2" component="h1">
            Каталог фотографий
          </Typography>
        </div>
        <Typography color="text.secondary" role="status">
          Найдено: {visibleProducts.length}
        </Typography>
      </div>
      <CatalogControls
        filters={filters}
        onChange={update}
        onReset={() => setParams({})}
      />
      <LoadState isLoading={isLoading} error={error} reload={reload} />
      {!isLoading && !error && (
        <>
          <ProductList
            products={visibleProducts.slice(
              (page - 1) * PAGE_SIZE,
              page * PAGE_SIZE,
            )}
          />
          {pageCount > 1 && (
            <Pagination
              aria-label="Страницы каталога"
              count={pageCount}
              page={page}
              onChange={(_, value) => update("page", String(value))}
              color="primary"
              sx={{ mt: 4, display: "flex", justifyContent: "center" }}
            />
          )}
        </>
      )}
    </>
  );
}
