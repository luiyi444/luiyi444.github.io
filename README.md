# Portafolio — Luiyi David Brito Palmezano

Portafolio web personal y profesional: laboratorio de ingeniería + cuaderno de exploración.
Estático, sin dependencias ni backend, listo para **GitHub Pages**.

## Estructura

```
Portafolio/
├── index.html          # Estructura del sitio (una sola página)
├── css/styles.css      # Diseño: grafito + azul eléctrico + acentos naranja
├── js/data.js          # TODO el contenido editable (textos, proyectos, links)
├── js/main.js          # Render de secciones, navegación, modal, animaciones
├── assets/             # favicon, imagen para compartir (og-image)
└── AGENTS.md           # Especificación del proyecto
```

**Para actualizar el contenido (proyectos, certificaciones, textos, enlaces) solo edita `js/data.js`.** Cada proyecto acepta una lista `media` con rutas a fotos/renders reales (ej. `"assets/proyectos/camara-vacio.jpg"`) y un `link` opcional con más detalles.

## Ejecutar localmente

Opción 1 — abrir directo: doble clic en `index.html`.

Opción 2 — servidor local (recomendado):

```bash
python -m http.server 8000
# abre http://localhost:8000
```

## Desplegar en GitHub Pages

1. Crea un repositorio en GitHub (ej. `portafolio` o `<usuario>.github.io`).
2. Desde esta carpeta:

```bash
git init
git add .
git commit -m "Portafolio inicial"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/<tu-repo>.git
git push -u origin main
```

3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. El sitio quedará en `https://<tu-usuario>.github.io/<tu-repo>/` (o `https://<tu-usuario>.github.io/` si el repo es `<usuario>.github.io`).

El sitio usa rutas relativas, así que funciona igual en la raíz de un repositorio de usuario o en un subdirectorio de proyecto.

## Pendientes por completar (espacios ya preparados)

- [ ] **Perfil de GitHub**: pegar la URL en `js/data.js → links.githubUrl` (aparece en hero y contacto).
- [ ] **Fotografía personal**: reemplazar el círculo con iniciales del hero (ver nota abajo).
- [ ] **Fotos/renders de proyectos**: agregar rutas en `projects[i].media` de `js/data.js`.
- [ ] **`siteUrl`**: una vez publicado, poner la URL final en `js/data.js → seo.siteUrl` para completar los metadatos Open Graph.

### Cómo poner la fotografía personal

En `js/main.js`, dentro de `renderHero()`, reemplaza el bloque `avatar` por:

```html
<div class="hero__avatar"><img src="assets/foto-luiyi.jpg" alt="Fotografía de Luiyi Brito" style="width:100%;height:100%;border-radius:50%;object-fit:cover;"></div>
```

(guarda la foto en `assets/` optimizada, idealmente cuadrada y de menos de 300 KB).

## Decisiones de diseño

- **Fondo grafito, azul eléctrico como color principal, naranja/amarillo como acentos**, tipografía Space Grotesk + Inter.
- **Sin porcentajes de habilidades**: las destrezas se agrupan por categorías; la tabla de herramientas solo muestra niveles confirmados.
- **Fabricación digital destacada** como tarjeta especial de la sección de habilidades.
- **Proyectos con estado real** ("En desarrollo", etc.) y espacio reservado para material visual propio: nada de fotos genéricas.
- **Animaciones discretas** con `IntersectionObserver`, desactivadas si el sistema pide `prefers-reduced-motion`.
- **Responsive** (escritorio/tablet/móvil), contraste alto, foco visible, texto alternativo y navegación accesible.
- **SEO + Open Graph** configurados (título, descripción, imagen 1200×630).

## Nota sobre la publicación

La autoría de *"Quantum and Artificial Intelligence: Exploring Their Convergence Through Scientometrics"* fue verificada: Luiyi David Brito Palmezano figura como coautor en la página de la revista Interfaces (Universidad Libre), Vol. 8 Núm. 1 (2025), DOI `10.18041/2619-4465/interfaces.1.13396`.
