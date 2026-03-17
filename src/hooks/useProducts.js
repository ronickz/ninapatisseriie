import { useEffect, useState } from "react";
import { getProductsFromSheet } from "../services/sheetsService";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCancelled = false;

    async function loadProducts() {
      setIsLoading(true);
      setError("");

      try {
        const productList = await getProductsFromSheet();

        if (!isCancelled) {
          setProducts(productList);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || "No se pudieron cargar los productos.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isCancelled = true;
    };
  }, []);

  return { products, isLoading, error };
}
