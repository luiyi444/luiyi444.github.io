# Portafolio — Luiyi David Brito Palmezano

Portafolio web personal y profesional, estilo **Swiss Tech / Editorial Asimétrico**:
layout de dos columnas con tarjeta de presentación sticky y navegación por secciones.
Estático, sin dependencias ni backend, listo para **GitHub Pages**.

## Estructura

```
Portafolio/
├── index.html          # Layout split-screen (columna izquierda + contenido)
├── css/styles.css      # Sistema Swiss Tech: #FAFAFA · #0052FF · Space Grotesk/Inter/IBM Plex Mono
├── js/data.js          # TODO el contenido editable (textos, proyectos, links)
├── js/main.js          # Render, scroll-spy, acordeón de habilidades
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

1. Crea un repositorio en GitHub (ej. `Portafolio` bajo el usuario `luiyi444`).
2. Desde esta carpeta:

```bash
git add .
git commit -m "Rediseño Swiss Tech"
git push -u origin main
```

3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. El sitio quedará en `https://luiyi444.github.io/Portafolio/` (URL ya configurada en `js/data.js → seo.siteUrl` y en las metas Open Graph).

El sitio usa rutas relativas, así que funciona igual en la raíz de un repositorio de usuario o en un subdirectorio de proyecto.

## Pendientes por completar (espacios ya preparados)

- [ ] **Fotografía personal**: no hay espacio de retrato en el diseño actual; se puede añadir a la columna izquierda cuando exista la foto.
- [ ] **Fotos/renders de proyectos**: agregar rutas en `projects[i].media` de `js/data.js` (solo los proyectos que quieras con imagen).
- [ ] **Links de proyectos**: opcionalmente, `projects[i].link` con repos o informes (activa la flecha ↗ como enlace).

## Decisiones de diseño (Swiss Tech / Editorial Asimétrico)

- **Layout split-screen** (≥1024px): columna izquierda sticky con nombre, píldora de estado pulsante, texto personal, navegación 01–04 con línea indicadora y redes; columna derecha con el contenido.
- **Paleta**: fondo `#FAFAFA` con cuadrícula de puntos sutil, tarjetas blancas, texto `#09090B`, acento azul eléctrico `#0052FF`, tinte `#EEF4FF`.
- **Tipografía sans-serif**: Space Grotesk (títulos, `-0.03em`), Inter (cuerpo, `1.65`), IBM Plex Mono (índices, tags, fechas).
- **Bento de métricas** con datos reales: semestre actual, 6 semestres en el top 15 de promedios, conteo de proyectos y artículos (calculado desde `data.js`).
- **Proyectos**: tarjetas apiladas con hover que eleva la tarjeta, borde azul y sombra suave; tags de aspectos técnicos en monospace; sin imágenes salvo las que se agreguen a `media`.
- **Artículos**: índice editorial con efecto spotlight (los demás elementos bajan a opacity 0.55 al pasar sobre uno).
- **Certificaciones**: grid de 2 columnas con enlace "Credencial ↗".
- **Habilidades**: acordeón por categoría + lista de herramientas con niveles confirmados (sin porcentajes inventados).
- **Microinteracciones**: scroll-spy en la navegación, `scroll-behavior: smooth`, entrada fade-up escalonada, `::selection` azul, todo desactivado con `prefers-reduced-motion`.

## Nota sobre la publicación

La autoría de *"Quantum and Artificial Intelligence: Exploring Their Convergence Through Scientometrics"* fue verificada: Luiyi David Brito Palmezano figura como coautor en la página de la revista Interfaces (Universidad Libre), Vol. 8 Núm. 1 (2025), DOI `10.18041/2619-4465/interfaces.1.13396`.
