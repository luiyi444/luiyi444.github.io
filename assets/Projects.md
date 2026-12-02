# Proyectos — Registro y estructura

Archivo para redactar y registrar los proyectos del portafolio. El sitio
web lee la lista desde `js/data.js → projects`; este documento fija la
estructura acordada para que agregar uno nuevo sea siempre igual.

## Flujo de trabajo

1. Guarda las imágenes del proyecto en `assets/images/`.
2. Agrega una fila a la tabla "Listado" de abajo.
3. Pásalo al sitio: edita `js/data.js → projects` con la plantilla, o
   pídeme que lo sincronice yo.

## Carpeta de imágenes

```
assets/images/
```

Nombres en minúsculas y sin espacios, agrupados por proyecto:
`camara-vacio-1.png`, `camara-vacio-2.png`, `engranajes-planetarios.jpg`, …

## Estructura de un proyecto

| Campo | Obligatorio | Qué contiene | Ejemplo |
|-------|-------------|--------------|---------|
| `name` | Sí | Nombre del proyecto | "Modelado y simulación de una cámara de vacío" |
| `status` | Sí | Estado real del proyecto (no afirmar que está terminado si no lo está) | "En desarrollo", "Diseño y simulación", "Proyecto técnico" |
| `area` | Sí | Áreas técnicas, en una línea | "Modelamiento matemático, métodos numéricos y Python" |
| `description` | Sí | Qué hace, cómo y con qué (2–4 líneas) | "Modelamiento del comportamiento dinámico de la presión…" |
| `media` | No | Lista de rutas de imágenes a mostrar. `[]` = espacio reservado con ícono de cámara | `["assets/images/camara-vacio-1.png"]` |
| `link` | No | URL con más detalles (repo, informe, video). `""` = título sin enlace | "https://github.com/luiyi444/mi-repo" |
| `aspects` | No | Notas internas de aspectos técnicos (el sitio hoy no las muestra) | `["Ecuaciones diferenciales", "RK4"]` |

Notas:

- Con `media: []` la tarjeta muestra un marcador: el espacio para tu imagen queda reservado.
- Con `link: ""` el título no es clickeable; con URL se abre en pestaña nueva.
- No inventes estados ni resultados: `status` y `description` deben reflejar la realidad.

## Plantilla

Copia este bloque dentro de `projects:` en `js/data.js`:

```js
{
  name: "",
  status: "",
  area: "",
  description: "",
  aspects: [],
  media: [],
  link: "",
},
```

---

## Listado actual (5)

| # | Proyecto | Estado | Imágenes | Enlace | En el sitio |
|---|----------|--------|----------|--------|-------------|
| 1 | Modelado y simulación de una cámara de vacío | En desarrollo | `assets/images/img_Proyecto-Modelado-Simulacion-Camara-Vacio.png` | — | Sí |
| 2 | Automatización del flujo de entrada de argón para una cámara de vacío de Sputtering | En desarrollo | — | — | Sí |
| 3 | Diseño de una bomba peristáltica | Diseño y simulación | — | — | Sí |
| 4 | Diseño y fabricación de sistemas de engranajes planetarios mediante impresión 3D | Proyecto técnico | — | — | Sí |
| 5 | Detección de manos con MediaPipe | Proyecto de programación | — | — | Sí |

> Escribe en "Imágenes" la ruta real cuando subas el archivo
> (ej. `assets/images/camara-vacio-1.png`); deja `—` si aún no la tienes.
