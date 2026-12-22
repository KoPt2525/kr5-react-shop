import { useEffect, useState } from "react";
import { ShopContext } from "./ShopContext";
import { useProducts } from "../hooks/useProducts";
import { readStorage, writeStorage } from "../utils/storage";
import {
  getCartLines,
  getCartTotals,
  isCart,
  promoCodes,
} from "../utils/cartUtils";
export default function ShopProvider({ children }) {
  const catalog = useProducts();
  const [cart, setCart] = useState(() => readStorage("kr5_cart", [], isCart));
  const [favorites, setFavorites] = useState(() =>
    readStorage(
      "kr5_favorites",
      [],
      (v) =>
        Array.isArray(v) && v.every((id) => Number.isSafeInteger(id) && id > 0),
    ),
  );
  const [promo, setPromo] = useState(() =>
    readStorage(
      "kr5_promo",
      "",
      (v) => v === "" || Object.hasOwn(promoCodes, v),
    ),
  );
  const [notice, setNotice] = useState("");
  useEffect(() => {
    writeStorage("kr5_cart", cart);
  }, [cart]);
  useEffect(() => {
    writeStorage("kr5_favorites", favorites);
  }, [favorites]);
  useEffect(() => {
    writeStorage("kr5_promo", promo);
  }, [promo]);
  const lines = getCartLines(cart, catalog.products);
  const totals = getCartTotals(lines, promo);
  function addToCart(product) {
    if (!product.isAvailable) return;
    setCart((items) => {
      const current = items.find((item) => item.productId === product.id);
      return current
        ? items.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: Math.min(99, item.quantity + 1) }
              : item,
          )
        : [...items, { productId: product.id, quantity: 1 }];
    });
    setNotice(`«${product.title}» — в корзине`);
  }
  function setQuantity(id, quantity) {
    if (Number.isInteger(quantity) && quantity >= 1 && quantity <= 99)
      setCart((items) =>
        items.map((item) =>
          item.productId === id ? { ...item, quantity } : item,
        ),
      );
  }
  const removeFromCart = (id) =>
    setCart((items) => items.filter((item) => item.productId !== id));
  const clearCart = () => {
    setCart([]);
    setPromo("");
  };
  const toggleFavorite = (id) =>
    setFavorites((ids) =>
      ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id],
    );
  return (
    <ShopContext.Provider
      value={{
        ...catalog,
        cart,
        lines,
        totals,
        favorites,
        promo,
        setPromo,
        addToCart,
        setQuantity,
        removeFromCart,
        clearCart,
        toggleFavorite,
        notice,
        setNotice,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
