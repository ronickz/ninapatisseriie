import { useEffect, useRef, useState } from "react";
import {
  getProductsCountFromSheet,
  getProductsPageFromSheet
} from "../services/sheetsService";

export function useProducts({ category, page, pageSize }) {
  const pageCacheRef = useRef(new Map());
  const countCacheRef = useRef(new Map());

  const [products, setProducts] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoadingPage, setIsLoadingPage] = useState(true);
  const [isLoadingCount, setIsLoadingCount] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cacheKey = `${category}|${page}|${pageSize}`;
    const cachedProducts = pageCacheRef.current.get(cacheKey);

    if (cachedProducts) {
      setProducts(cachedProducts);
      setIsLoadingPage(false);
      return;
    }

    const controller = new AbortController();
    let isCancelled = false;

    setIsLoadingPage(true);
    setError("");

    getProductsPageFromSheet({
      category,
      page,
      pageSize,
      signal: controller.signal
    })
      .then((rows) => {
        if (isCancelled) {
          return;
        }

        pageCacheRef.current.set(cacheKey, rows);
        setProducts(rows);
      })
      .catch((err) => {
        if (isCancelled || err.name === "AbortError") {
          return;
        }

        setError(err.message || "No se pudieron cargar los productos.");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoadingPage(false);
        }
      });

    return () => {
      isCancelled = true;
      controller.abort();
    };
  }, [category, page, pageSize]);

  useEffect(() => {
    const cacheKey = category;
    const cachedCount = countCacheRef.current.get(cacheKey);

    if (typeof cachedCount === "number") {
      setTotalItems(cachedCount);
      setIsLoadingCount(false);
      return;
    }

    const controller = new AbortController();
    let isCancelled = false;

    setIsLoadingCount(true);
    setTotalItems(0);

    getProductsCountFromSheet({ category, signal: controller.signal })
      .then((count) => {
        if (isCancelled) {
          return;
        }

        countCacheRef.current.set(cacheKey, count);
        setTotalItems(count);
      })
      .catch((err) => {
        if (isCancelled || err.name === "AbortError") {
          return;
        }

        setError(err.message || "No se pudo calcular el total de productos.");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoadingCount(false);
        }
      });

    return () => {
      isCancelled = true;
      controller.abort();
    };
  }, [category]);

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const isLoading = isLoadingPage || (isLoadingCount && totalItems === 0);

  return {
    products,
    totalItems,
    totalPages,
    isLoading,
    error
  };
}
