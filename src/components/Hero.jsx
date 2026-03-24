const HERO_IMAGE =
  "https://drive.google.com/uc?export=view&id=1O9uuFP6PHwHiAx702cPfeSRR010WDwkK";

export default function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy fade-in">
          <p className="kicker">Combos para cada antojo</p>
          <h1>Sabores caseros para tus momentos dulces y salados</h1>
          <p>
            En nina patisseriie armamos cajas listas para compartir, regalar o
            disfrutar cuando quieras. Elegi tus productos, arma tu carrito y
            finaliza tu pedido por WhatsApp en segundos.
          </p>
          <a href="#productos" className="cta-main">
            Ver productos
          </a>
        </div>

        <div className="hero-visual fade-in-delay">
          <img
            src={HERO_IMAGE}
            alt="Mesa con variedad de comida dulce y salada"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
