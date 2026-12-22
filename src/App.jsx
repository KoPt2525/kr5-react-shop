import { useEffect, useMemo, useState } from "react";
import { Route, Routes, useLocation, Link } from "react-router-dom";
import {
  Alert,
  Container,
  CssBaseline,
  Snackbar,
  ThemeProvider,
} from "@mui/material";
import { makeTheme } from "./theme/muiTheme";
import { readStorage, writeStorage } from "./utils/storage";
import ShopProvider from "./context/ShopProvider";
import { useShop } from "./context/ShopContext";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";
function Notifications() {
  const { notice, setNotice } = useShop();
  return (
    <Snackbar
      open={Boolean(notice)}
      autoHideDuration={2600}
      onClose={() => setNotice("")}
    >
      <Alert severity="success" onClose={() => setNotice("")}>
        {notice}
      </Alert>
    </Snackbar>
  );
}
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("main-content")?.focus();
    document.title = `${pathname.startsWith("/catalog") ? "Каталог" : pathname === "/cart" ? "Корзина" : pathname === "/order" ? "Заявка" : "Авторские фотографии"} — OnlyFollowers`;
  }, [pathname]);
  return null;
}
export default function App() {
  const [mode, setMode] = useState(() =>
    readStorage("kr5_theme", "light", (v) => v === "light" || v === "dark"),
  );
  const theme = useMemo(() => makeTheme(mode), [mode]);
  useEffect(() => {
    writeStorage("kr5_theme", mode);
  }, [mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ShopProvider>
        <a className="skip-link" href="#main-content">
          Перейти к содержимому
        </a>
        <Header
          mode={mode}
          onToggleTheme={() =>
            setMode((value) => (value === "light" ? "dark" : "light"))
          }
        />
        <Container
          component="main"
          id="main-content"
          tabIndex={-1}
          maxWidth="lg"
          className="main-content"
        >
          <RouteEffects />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:productId" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>
        <footer className="site-footer">
          <div>
            <Link to="/" className="brand">
              Only<span>Followers</span>
            </Link>
            <p>Личный взгляд на большое путешествие.</p>
          </div>
          <p>
            KoPt2525
            <br />
            КР №5
            <br />
            Учебный магазин · 2026
          </p>
        </footer>
        <Notifications />
      </ShopProvider>
    </ThemeProvider>
  );
}
