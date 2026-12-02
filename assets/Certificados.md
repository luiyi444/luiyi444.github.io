# Certificados — Registro y estructura

Archivo para ir agregando tus certificaciones. El sitio web lee la lista
desde `js/data.js → certifications`.

## Flujo de trabajo

1. Copia el enlace de verificación de la credencial.
2. (Opcional) guarda la imagen o el escaneo en `assets/certificados/`.
3. Agrega una fila a la tabla "Listado" de abajo.
4. Pásalo al sitio: edita `js/data.js → certifications` con la plantilla, o
   pídeme que lo sincronice yo.

## Carpeta de imágenes

```
assets/certificados/
```

Nombres en minúsculas y sin espacios: `b1-english.png`, `matlab-onramp.png`,
`python-developer.jpg`, …

## Estructura de una certificación

| Campo | Obligatorio | Qué contiene | Ejemplo |
|-------|-------------|--------------|---------|
| `name` | Sí | Nombre tal como aparece en el certificado | "MATLAB Onramp" |
| `issuer` | Sí | Institución emisora | "MathWorks" |
| `link` | Sí | URL de verificación de la credencial | "https://matlabacademy.mathworks.com/…" |
| `image` | No | Ruta de la imagen (solo registro; el sitio hoy muestra nombre, institución y enlace) | `assets/certificados/matlab-onramp.png` |

## Plantilla

Copia este bloque dentro de `certifications:` en `js/data.js`:

```js
{
  name: "",
  issuer: "",
  link: "",
},
```

---

## Listado actual (6)

| # | Certificación | Institución | Enlace | Imagen | En el sitio |
|---|---------------|-------------|--------|--------|-------------|
| 1 | Python Developer Certification | freeCodeCamp | [Ver](https://freecodecamp.org/certification/luiyibrito/python-v9) | — | Sí |
| 2 | B1 English for Developers | freeCodeCamp | [Ver](https://freecodecamp.org/certification/luiyibrito/b1-english-for-developers) | `assets/certificados/b1-english.png` | Sí |
| 3 | Onshape Hands-On Test Drive Completion | Onshape (PTC) | [Ver](https://ti-user-certificates.s3.amazonaws.com/6e557ed6-d03d-4c48-9492-4d18d145d7a1/0e2f6e0f-e79c-4929-819c-b02faf411815-luiyi-brito-palmezano-781226ea-0785-424a-8a57-3bdd87bd2d8d-certificate.pdf) | — | Sí |
| 4 | Simulink Onramp | MathWorks | [Ver](https://matlabacademy.mathworks.com/progress/share/certificate.html?id=9dc9f0f1-f5e7-4103-a95d-626f54dd4fea) | — | Sí |
| 5 | Simscape Onramp | MathWorks | [Ver](https://matlabacademy.mathworks.com/progress/share/certificate.html?id=49866936-d578-4a00-800c-90615cf97c20) | — | Sí |
| 6 | MATLAB Onramp | MathWorks | [Ver](https://matlabacademy.mathworks.com/progress/share/certificate.html?id=e8c12458-79e1-436c-9b59-8dd1c522ebbd) | `assets/certificados/matlab-onramp.png` | Sí |

> Escribe en "Imagen" la ruta real cuando subas el archivo; deja `—` si aún no la tienes.
