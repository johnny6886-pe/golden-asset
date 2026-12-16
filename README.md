# Golden Asset Web

Sitio estático HTML, CSS y JavaScript.

- `index.html` y `404.html`: raíz.
- `pages/`: páginas institucionales.
- `services/`: líneas de servicio.
- `articles/`: publicaciones.
- `assets/`: imágenes, fuentes locales, logotipo e iconos.
- `css/` y `js/`: estilos y comportamiento compartidos.

## Uso
Ejecutar `python -m http.server 8000` desde la raíz.

## Publicación
Copiar el contenido de esta carpeta a la fuente existente de GitHub Pages. Conservar CNAME y verificaciones del dominio si existen. No cambiar DNS.
Comprobar HTTPS, navegación, formulario Web3Forms, 404 y sitemap después de publicar. Redes sociales pendientes.

Las URLs de las páginas internas incluyen sus nuevas carpetas. La página 404 usa rutas absolutas del dominio raíz.
