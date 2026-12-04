# Angelo Miranda · Entrenador de fútbol

Landing page personal de Angelo Miranda: perfil, modelo de juego (pizarra táctica interactiva), metodología, trayectoria y contacto. Está en castellano e inglés.

**Web:** https://ragsparks.github.io/angelo-miranda/

Es una web estática (HTML, CSS y JavaScript sin dependencias de build), pensada para GitHub Pages.

## Estructura

| Ruta | Qué contiene |
|---|---|
| `index.html` | Todo el contenido en castellano |
| `assets/js/i18n.js` | Traducción al inglés (mismas claves `data-i18n` que el HTML) |
| `assets/js/board.js` | Pizarra táctica: las 5 fases del 1-4-3-3, posiciones y flechas |
| `assets/js/method.js` | Pirámide de formación, semana tipo y sesión de 90' |
| `assets/js/contact.js` | Teléfono y email de los botones (no aparecen en el HTML) |
| `assets/js/ball.js` | Balón 3D (WebGL), con imagen de respaldo `assets/img/balon.webp` |
| `assets/css/styles.css` | Diseño, colores y animaciones |
| `docs/CV-Angelo-Miranda.pdf` | CV descargable |
| `angelo-miranda.vcf` | Tarjeta de contacto para el móvil |
| `qr/` | QR para imprimir (SVG vectorial y PNG de 2000 px) |

## Cambios habituales

- **Textos:** se editan en `index.html`; si cambias un texto, cambia también su versión inglesa en `i18n.js`.
- **Teléfono o email:** en `assets/js/contact.js`, en `angelo-miranda.vcf` y en el PDF del CV.
- **Disponibilidad:** busca `hero.status` en `index.html` y en `i18n.js`.
- **Nuevo club:** copia uno de los `<li class="tl reveal">` de la sección `#trayectoria` y añade su traducción en `i18n.js`.

Para verla en local: `python3 -m http.server` dentro de la carpeta y abre http://localhost:8000.

## Publicación (GitHub Pages)

La web vive en la carpeta `angelo-miranda/` del repositorio `Ragsparks/ragsparks.github.io`. GitHub Pages la sirve en la URL de arriba un par de minutos después de cada cambio que se sube a `main`.

### Dominio propio (opcional)

Un dominio propio necesita que la web tenga su repositorio aparte:

1. Compra el dominio (por ejemplo `angelomiranda.es`; cuesta unos 10–15 € al año).
2. Crea un repositorio público llamado `angelo-miranda` con el contenido de esta carpeta. En *Settings → Pages*, elige *Deploy from a branch*, rama `main` y carpeta `/ (root)`. Después borra la carpeta `angelo-miranda/` de `ragsparks.github.io`.
3. En el proveedor del dominio, crea un registro `CNAME` de `www` a `ragsparks.github.io`, y registros `A` del dominio raíz a `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`.
4. En *Settings → Pages → Custom domain*, escribe el dominio y activa *Enforce HTTPS*.
5. Sustituye `ragsparks.github.io/angelo-miranda` por el dominio nuevo en `index.html`, `sitemap.xml`, `robots.txt` y `angelo-miranda.vcf`.

Como el repositorio nuevo se llama igual que la carpeta, la URL antigua sigue funcionando y GitHub la redirige al dominio. Los QR ya impresos siguen sirviendo.

## Créditos

- Fotos: @fotos_lancina y archivo personal de Angelo Miranda. Las caras de los menores están difuminadas.
- Tipografías: Archivo, Manrope y JetBrains Mono (SIL Open Font License).
- Generador de QR: qrcode-generator (MIT).
