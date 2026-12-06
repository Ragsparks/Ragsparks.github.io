# Conectar los pagos con Stripe

La web es estática (GitHub Pages, sin servidor), así que usamos **Stripe Payment Links**: Stripe aloja la página de pago y la web solo enlaza a ella. No hay que tocar claves secretas ni código de servidor.

## 1. Antes de crear los enlaces (una vez)

En [dashboard.stripe.com](https://dashboard.stripe.com) (entras con tu cuenta de Google):

1. **Configuración → Datos públicos de la empresa**: nombre "RAG Sparks", email de soporte y la web `https://ragsparks.github.io`. Añade la URL de las condiciones: `https://ragsparks.github.io/legal/condiciones.html` (así Stripe puede pedir que se acepten al pagar).
2. **Configuración → Emails a clientes**: activa los recibos de pagos correctos.
3. **Impuestos**: decide cómo cobrar el IVA (ver abajo).
4. Comprueba que estás en **modo real** (no "modo de prueba") cuando crees los enlaces definitivos.

### IVA
Los precios de la web son **sin IVA**. Dos opciones:

- **Sencilla**: crea cada precio ya con el IVA sumado (por ejemplo, anticipo Esencial 395 € + 21 % = **477,95 €**) y pon en la descripción "IVA incluido".
- **Automática**: activa Stripe Tax (tiene coste por transacción) y marca "Recaudar impuestos automáticamente" en cada enlace.

En ambos casos activa en el enlace **"Recopilar números de identificación fiscal"** y **"Recopilar dirección de facturación"**: los necesitas para hacer la factura.

## 2. Crear los 6 enlaces

**Catálogo de productos → Añadir producto** y después **Payment Links → Nuevo**:

| Clave en `index.html` | Producto | Importe sin IVA | Con 21 % IVA | Tipo |
|---|---|---|---|---|
| `anticipoEsencial` | Anticipo 50 % · Reforma Esencial | 395 € | 477,95 € | Pago único |
| `anticipoCompleta` | Anticipo 50 % · Tienda completa | 645 € | 780,45 € | Pago único |
| `anticipoGrande` | Anticipo 50 % · Tienda grande | 945 € | 1.143,45 € | Pago único |
| `limpieza` | Limpieza a fondo | 290 € | 350,90 € | Pago único |
| `mantBasico` | Mantenimiento Básico | 39 €/mes | 47,19 €/mes | Recurrente mensual |
| `mantCrecimiento` | Mantenimiento Crecimiento | 119 €/mes | 143,99 €/mes | Recurrente mensual |

En cada enlace, en **Después del pago → No mostrar la página de confirmación → Redirigir a tu sitio web**: `https://ragsparks.github.io/gracias/`.

Para el **segundo 50 %** (al abrir la tienda) no hace falta enlace en la web: crea una factura o un enlace de un solo uso desde Stripe y envíaselo al cliente.

## 3. Pegarlos en la web

Abre `index.html`, busca el bloque `const PAGOS = {` cerca del final y pega cada enlace entre las comillas:

```js
anticipoEsencial: "https://buy.stripe.com/xxxxxxxx",
```

Mientras un enlace esté vacío, su botón dice "Pídenos el enlace de pago" y lleva al formulario. Solo se aceptan enlaces de `buy.stripe.com`, `book.stripe.com` (los de botón "Reservar") o `checkout.stripe.com`.

**Estado (6 dic 2026):** los 6 enlaces ya están creados en Stripe y pegados en `PAGOS`. Recogen nombre, empresa (opcional), dirección de facturación y NIF. Muestran un mensaje propio tras el pago; cuando la web esté publicada se puede cambiar a redirigir a `/gracias/`.

## 4. Facturas

El recibo de Stripe **no es una factura** válida en España. Por cada pago tienes que emitir una factura numerada con tu NIF, el del cliente y el IVA desglosado. Puedes usar Stripe Invoicing o un programa de facturación. Ojo: Verifactu (software de facturación homologado) será obligatorio para autónomos a partir de 2027; elige ya un programa que lo cumpla.
