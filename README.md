# nina patisseriie - landing React

Landing en React + Vite para vender combos dulces y salados con:

- Header con menu: Inicio, Productos, Nosotros, Contacto
- Hero principal con imagen de comida
- Productos cargados desde Google Sheets con paginacion por servidor
- Carrito con cantidades
- Checkout a WhatsApp con mensaje prearmado

## 1) Configuracion

1. Copia `.env.example` a `.env`
2. Completa los datos:

```env
VITE_WHATSAPP_NUMBER=5491112345678
VITE_GOOGLE_SHEET_ID=...
# opcional (si no se define, toma la primera pestaña)
VITE_GOOGLE_SHEET_GID=...
```

Opcional: en vez de `ID/GID`, puedes usar URL directa del endpoint `gviz/tq`:

```env
VITE_GOOGLE_SHEET_GVIZ_URL=https://docs.google.com/spreadsheets/d/.../gviz/tq
```

## 2) Formato del spreadsheet

La primera fila del sheet debe tener estos encabezados exactos:

- `nombre`
- `categoria` (valores: `dulce` o `salado`)
- `precio`
- `img` (URL de la imagen)

## 3) Requisitos de Google Sheets

- El archivo debe estar publicado o compartido para lectura publica.
- El frontend usa endpoint `gviz` con `limit/offset`, por eso solo baja la pagina actual.

## 4) Ejecutar proyecto

```bash
npm install
npm run dev
```

Build de produccion:

```bash
npm run build
```

## Mensaje de checkout WhatsApp

El boton de compra abre WhatsApp con este inicio:

`Hola Mica, me interesa comprar  estos combos:`

Y agrega la lista de productos seleccionados con total estimado.
