import { createWhatsAppCheckoutLink } from "../utils/whatsapp";

export default function ContactSection({ whatsappNumber }) {
  const contactMessage =
    "Hola Mica, quiero consultar por los combos disponibles.";
  const contactUrl = createWhatsAppCheckoutLink(whatsappNumber, contactMessage);

  return (
    <section id="contacto" className="contact-section">
      <div className="container contact-grid">
        <div>
          <p className="kicker">Contacto</p>
          <h2>Hace tu consulta o pedido</h2>
          <p>
            Atendemos por WhatsApp para coordinar tu compra, metodos de pago y
            entrega.
          </p>
        </div>

        <div className="contact-actions">
          <a
            href={contactUrl || "#"}
            target={contactUrl ? "_blank" : undefined}
            rel={contactUrl ? "noopener noreferrer" : undefined}
            className={`cta-main ${contactUrl ? "" : "is-disabled"}`}
            aria-disabled={!contactUrl}
          >
            Escribir por WhatsApp
          </a>
          {!contactUrl ? (
            <p className="warning-text">
              Configura el numero de WhatsApp en el archivo .env para habilitar
              esta opcion.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
