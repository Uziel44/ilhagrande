# Guia Ilha Grande Aventura

Landing page estática (HTML, CSS y JavaScript, sin frameworks ni compilación).

Publicada con GitHub Pages desde `main`: <https://ilhagrandeaventura.plexiweb.app/>

## Estructura

```
index.html            Estructura y texto en inglés
assets/
  css/styles.css      Estilos y paletas (variables en :root)
  js/main.js          Menú móvil, acordeón, diálogos y año del footer
  js/i18n.js          Portugués, español y selector de idioma
  img/backgrounds/    Fondos de sección
  img/gallery/        Fotos de los carruseles
  img/people/         Foto del guía
  img/posters/        Imagen previa de videos
  img/brand/          Favicon, vista previa al compartir y logos de reseñas
  img/flags/          Banderas del selector de idioma
  video/              Videos
CNAME                 Dominio propio
robots.txt, sitemap.xml
```

Los archivos se nombran en minúsculas, con guiones y sin espacios.

## Probar en local

```
python -m http.server 8080
```

Después, abrir <http://localhost:8080>.

## Idiomas

El inglés vive en `index.html`; el portugués y el español, en `assets/js/i18n.js`.

- Texto: `data-i18n="clave"`
- Atributos: `data-i18n-attr="alt:clave"`
- Mensaje de WhatsApp: `data-wa-key="clave"`

Al cambiar un texto, actualizar los tres idiomas. Los nombres propios se escriben en portugués en inglés y portugués.

## Al editar

- Si se cambia el CSS o el JS, subir el número `?v=` en `index.html` para evitar la caché.
- Las fotos originales y el material sin usar se guardan fuera del repositorio, en `originales/`.
