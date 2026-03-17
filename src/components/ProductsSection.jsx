import { useEffect, useMemo, useState } from "react";
import ProductListItem from "./ProductListItem";

const ITEMS_PER_PAGE = 6;

const CATEGORY_OPTIONS = [
  { value: "todos", label: "Todos" },
  { value: "dulce", label: "Dulce" },
  { value: "salado", label: "Salado" }
];

function buildVisiblePages(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "...",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages
    ];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages
  ];
}

export default function ProductsSection({
  products,
  isLoading,
  error,
  onAddToCart
}) {
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "todos") {
      return products;
    }

    return products.filter((product) => product.category === selectedCategory);
  }, [products, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const visiblePages = useMemo(
    () => buildVisiblePages(currentPage, totalPages),
    [currentPage, totalPages]
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  useEffect(() => {
    setCurrentPage((prevPage) => Math.min(prevPage, totalPages));
  }, [totalPages]);

  const categoryLabel =
    selectedCategory === "todos" ? "todos" : `solo ${selectedCategory}`;

  return (
    <section id="productos" className="products-section container">
      <div className="section-heading">
        <p className="kicker">Catalogo</p>
        <h2>Productos</h2>
        <p>
          Elegi los productos que mas te gusten y arma tu combo ideal para
          disfrutar o compartir.
        </p>
      </div>

      {isLoading ? (
        <p className="feedback-message">Cargando productos...</p>
      ) : null}

      {!isLoading && error ? (
        <p className="feedback-message error">{error}</p>
      ) : null}

      {!isLoading && !error ? (
        <div>
          <div className="catalog-toolbar">
            <div className="category-switch" role="group" aria-label="Filtrar categoria">
              {CATEGORY_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`switch-btn ${
                    selectedCategory === option.value ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedCategory(option.value)}
                  aria-pressed={selectedCategory === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="catalog-status">
              Mostrando {categoryLabel}: {filteredProducts.length} combos.
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <p className="feedback-message">
              No hay combos en esta categoria por ahora.
            </p>
          ) : (
            <div className="products-list-shell">
              <ul className="products-list">
                {paginatedProducts.map((product) => (
                  <ProductListItem
                    key={product.id}
                    product={product}
                    onAdd={onAddToCart}
                  />
                ))}
              </ul>
            </div>
          )}

          {filteredProducts.length > ITEMS_PER_PAGE ? (
            <div className="pagination-bar">
              <button
                type="button"
                className="page-nav"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
              >
                Anterior
              </button>

              <div className="page-numbers">
                {visiblePages.map((value, index) =>
                  value === "..." ? (
                    <span key={`ellipsis-${index}`} className="page-ellipsis">
                      ...
                    </span>
                  ) : (
                    <button
                      key={value}
                      type="button"
                      className={`page-number-btn ${
                        currentPage === value ? "is-active" : ""
                      }`}
                      onClick={() => setCurrentPage(value)}
                    >
                      {value}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                className="page-nav"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage === totalPages}
              >
                Siguiente
              </button>

              <p className="page-summary">
                Pagina {currentPage} de {totalPages}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
