import { useEffect, useState } from "react";
import { getProducts } from "../api/productsApi";
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    getProducts({ signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted && err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => controller.abort();
  }, [reloadKey]);
  const reload = () => {
    setError("");
    setLoading(true);
    setReloadKey((key) => key + 1);
  };
  return { products, isLoading, error, reload };
}
