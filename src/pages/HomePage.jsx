import { Button, Chip, Typography } from "@mui/material";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import ProductList from "../components/ProductList";
import LoadState from "../components/LoadState";
export default function HomePage() {
  const { products, isLoading, error, reload } = useShop();
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(8,28,51,.88),rgba(8,28,51,.1)),url(${import.meta.env.BASE_URL}images/fuji-bg.jpg)`,
        }}
      >
        <div className="hero-content">
          <Chip
            label="Япония и Катар · личная коллекция"
            size="small"
            sx={{ color: "white", bgcolor: "#ffffff22", mb: 3 }}
          />
          <Typography component="h1" variant="h1">
            Моменты,
            <br />
            которые
            <br />
            остаются.
          </Typography>
          <p>
            Улицы Токио, вкус рамена и характер в каждом кадре. Авторские
            фотографии для твоих историй.
          </p>
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            sx={{
              bgcolor: "white",
              color: "#063569",
              "&:hover": { bgcolor: "#eaf2ff" },
            }}
          >
            Смотреть коллекцию
          </Button>
        </div>
        <span className="hero-caption">Фудзи, Япония / из личного архива</span>
      </section>
      <div className="benefits">
        <div>
          <strong>12 фотографий</strong>
          <span>Четыре темы, одна поездка</span>
        </div>
        <div>
          <strong>Авторские кадры</strong>
          <span>Авторские фотографии</span>
        </div>
        <div>
          <strong>Цифровая коллекция</strong>
          <span>Без физической доставки</span>
        </div>
      </div>
      <section>
        <div className="page-heading">
          <div>
            <p className="eyebrow">Выбор из коллекции</p>
            <Typography component="h2" variant="h2">
              Особенные кадры
            </Typography>
          </div>
          <Button component={Link} to="/catalog" endIcon={<ArrowForward />}>
            Весь каталог
          </Button>
        </div>
        <LoadState isLoading={isLoading} error={error} reload={reload} />
        {!isLoading && !error && (
          <ProductList
            products={products
              .filter((p) => p.isFeatured || p.isPopular)
              .slice(0, 3)}
          />
        )}
      </section>
    </>
  );
}
