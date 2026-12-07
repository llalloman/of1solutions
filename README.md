# OF1 Solutions — sitio corporativo

Sitio estático en HTML, CSS y JavaScript para Cloudflare. No requiere compilación ni dependencias.

## Páginas

- `index.html`: portada, servicios, explorador interactivo de productos, metodología, equipo y contacto.
- `erp.html`: FacturaOF1 ERP.
- `software.html`: desarrollo de software empresarial.
- `ia.html`: IA y automatización.
- `firma-electronica.html`: vigencias y precios de firma electrónica.
- `firmador.html`: OF1 Firmador y una vista real del producto.
- `ligas.html`: Sistema de Ligas Barriales y portal deportivo.

Los estilos compartidos están en `styles.css` y las interacciones en `scripts.js`. Las imágenes de marca, las capturas de producto y la fotografía de Walter están en `assets/`.

## Vista local

```sh
python3 -m http.server 8000
```

Abrir `http://localhost:8000`.

## Contacto

El formulario de la portada envía a Formspree mediante el endpoint configurado en `index.html`; `scripts.js` gestiona el envío y la respuesta visible. Antes de publicar cambios en el formulario, verificar el endpoint, destinatario, protección contra spam y recepción real de una consulta de prueba. Los enlaces de correo y WhatsApp ofrecen canales alternativos.

## Publicación

El proyecto conserva `wrangler.toml` para Cloudflare. El contenido publicable está en la raíz del repositorio. La publicación se realiza mediante la integración de Git o el flujo de despliegue configurado en Cloudflare.

## Contenido por confirmar

- Vigencias y precios de firma electrónica en `firma-electronica.html`.
- Fotos de los demás integrantes antes de incorporarlas. Los nombres y especialidades visibles proceden de los datos ya publicados en la rama remota.
- Casos de éxito reales y resultados verificables cuando estén disponibles.
