import { useState } from "react";
import logo from "../../logo.png";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Productos", href: "#productos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" }
];

export default function Header({ totalItems, onOpenCart }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a className="brand" href="#inicio" onClick={handleLinkClick}>
          <img src={logo} alt="Logo de Nina Patisseriie" className="brand-logo" />
          <span className="brand-text">nina patisseriie</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Abrir menu"
          aria-expanded={isMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${isMenuOpen ? "is-open" : ""}`}>
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
          <button type="button" className="header-cart-btn" onClick={onOpenCart}>
            Carrito ({totalItems})
          </button>
        </nav>
      </div>
    </header>
  );
}
