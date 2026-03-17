import { formatCurrency } from "../utils/currency";

function getCategoryLabel(category) {
  if (category === "dulce") {
    return "Dulce";
  }

  if (category === "salado") {
    return "Salado";
  }

  return category;
}

export default function ProductListItem({ product, onAdd }) {
  return (
    <li className="product-list-item">
      <img
        src={product.image}
        alt={product.name}
        className="product-list-image"
        loading="lazy"
        decoding="async"
      />

      <div className="product-list-copy">
        <h3>{product.name}</h3>
        <p className="product-list-category">{getCategoryLabel(product.category)}</p>
      </div>

      <p className="product-list-price">{formatCurrency(product.price)}</p>

      <button
        type="button"
        className="add-btn add-btn-inline"
        onClick={() => onAdd(product)}
      >
        Agregar
      </button>
    </li>
  );
}
