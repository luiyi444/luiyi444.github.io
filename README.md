# Portafolio — Luiyi David Brito Palmezano

Portafolio web personal y profesional, estilo **Swiss Tech / Editorial Asimétrico**:
layout de dos columnas con tarjeta de presentación sticky y navegación por secciones.
Estático, sin dependencias ni backend, listo para **GitHub Pages**.

## Estructura

```
Portafolio/
├── index.html            # Layout split-screen (columna izquierda + contenido)
├── css/styles.css        # Sistema Swiss Tech: tokens en :root
├── js/data.js            # TODO el contenido editable (textos, proyectos, links)
├── js/main.js            # Render, scroll-spy, acordeón de habilidades
├── assets/                 # favicon, og-image, certificados/ (certificados), images/ (proyectos)
├── assets/Projects.md      # Registro y estructura de los proyectos
├── assets/Certificados.md  # Registro y estructura de los certificados
└── AGENTS.md               # Especificación del proyecto
```

**Para actualizar el contenido (proyectos, certificaciones, textos, enlaces) solo edita `js/data.js`.** Los registros `assets/Projects.md` y `assets/Certificados.md` documentan la estructura y el listado actual de proyectos y certificados. Cada proyecto acepta una lista `media` con rutas a fotos/renders reales (ej. `"assets/images/camara-vacio.jpg"`) y un `link` opcional con más detalles.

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

- [ ] **Fotografía personal**: guarda tu foto en `assets/` (idealmente cuadrada, <300 KB) y escribe la ruta en `js/data.js → identity.photo` (ej. `"assets/foto-luiyi.jpg"`). Mientras esté vacío se muestran las iniciales.
- [ ] **Fotos/renders de proyectos**: agregar rutas en `projects[i].media` de `js/data.js` (solo los proyectos que quieras con imagen).
- [ ] **Links de proyectos**: opcionalmente, `projects[i].link` con repos o informes (activa la flecha ↗ como enlace).

## Decisiones de diseño (Swiss Tech / Editorial Asimétrico)

- **Header superior sticky** con el título "Web de Presentación" y navegación `01–04` (Proyectos, Artículos, Certificaciones, Habilidades) con subrayado animado y scroll-spy.
- **Layout split-screen** (≥1024px): columna izquierda sticky con avatar (foto o iniciales), nombre, rol y frase personal; columna derecha con el contenido.
- **Paleta dark**: fondo `#0A0A0B` con cuadrícula de puntos sutil, tarjetas `#131316`, texto `#FAFAFA`, azul eléctrico `#0052FF` (marca) y `#5B8DFF` (enlaces sobre oscuro).
- **Tipografía sans-serif**: Space Grotesk (títulos, `-0.03em`), Inter (cuerpo, `1.65`), IBM Plex Mono (índices, tags, fechas).
- **Bento de métricas** con datos reales: semestre actual, 6 semestres en el top 15 de promedios, conteo de proyectos y artículos (calculado desde `data.js`).
- **Proyectos**: carrusel con scroll horizontal (`scroll-snap`); cada tarjeta abre con un espacio de imagen (foto/render real desde `media`, o marcador con cuadrícula) más título, estado real y descripción.
- **Artículos**: índice editorial con efecto spotlight (los demás elementos bajan a opacity 0.55 al pasar sobre uno).
- **Certificaciones**: grid de 2 columnas con enlace "Credencial ↗".
- **Habilidades**: acordeón por categoría, simplificado a las habilidades principales, más herramientas con niveles confirmados (sin porcentajes inventados).
- **Microinteracciones**: scroll-spy en la navegación, `scroll-behavior: smooth`, entrada fade-up escalonada, `::selection` azul, todo desactivado con `prefers-reduced-motion`.

## Nota sobre la publicación

La autoría de *"Quantum and Artificial Intelligence: Exploring Their Convergence Through Scientometrics"* fue verificada: Luiyi David Brito Palmezano figura como coautor en la página de la revista Interfaces (Universidad Libre), Vol. 8 Núm. 1 (2025), DOI `10.18041/2619-4465/interfaces.1.13396`.
