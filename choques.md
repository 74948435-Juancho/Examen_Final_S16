# Choques de cascada — Volcantech 

Grupo 3 — Cañari, Lopez, Hancco, Ccarita,Perena


Bootstrap inyecta su Reboot (un reset/normalize propio) apenas se conecta el
CDN. Como nuestro `estilos.css` carga **después** en el `<link>`, todo lo que
nosotros definimos explícitamente gana la cascada. Los choques reales
aparecen donde Bootstrap toca algo que nuestro CSS **no** estaba definiendo.



### Choque 1 — Tamaño de los `<h2>`/`<h3>` sin tamaño propio
Bootstrap Reboot define tamaños base para `h1`–`h6` (h2 = 2rem, h3 = 1.75rem,
peso 500). En la S13 varios títulos no tenían `font-size` propio y dependían
del tamaño nativo del navegador, así que cambiaron de tamaño al conectar el
framework:
- `<h2>¿Quiénes Somos?</h2>` (informacion.html) se veía más chico que antes.
- `<h3>Buscar Productos</h3>` y `<h3>Nuestros Productos Destacados</h3>` cambiaron
  ligeramente de tamaño/peso.

**Decisión:** en los `<h3>` del catálogo se ACEPTA el tamaño de Bootstrap (se
ve bien y es consistente). En `.about-title h2` se SOBRESCRIBE en
`estilos.css` (`font-size: 2.5rem`) para conservar el diseño original.

### Choque 2 — Reset global de `<button>`
Bootstrap resetea el elemento `button` (sin borde nativo del navegador,
hereda la tipografía, `cursor: pointer`) para **todos** los botones, no solo
los que llevan la clase `.btn`. Nuestros botones (`.btn-add`, `.btn-view`,
`.btn-pay`, `.btn-danger`) ya definían `background-color`, `padding`,
`border-radius` y `cursor` de forma explícita.

**Decisión:** ACEPTAR sin cambios — el resultado visual final es idéntico al
de la S13 porque nuestras reglas, al ser más específicas y cargar después,
ganan en todas las propiedades que nos importan.

### Choque 3 — Márgenes/padding por defecto del `body`
Bootstrap también resetea márgenes del `body`. En nuestro caso no se notó
ningún cambio porque ya teníamos `* { margin: 0; padding: 0; }` en la
S13, así que ambos resets coinciden.

**Decisión:** ACEPTAR — sin impacto visible, los dos frameworks (el nuestro
y Bootstrap) "piensan" lo mismo aquí.

### Choque 4 — Regla CSS huérfana: `.header-container` en el media query
Al reemplazar el `<header>` artesanal por la navbar de Bootstrap, la regla
`@media (max-width:480px){ .header-container{...} }` dejó de tener un
elemento al cual aplicarse (es código muerto).

**Decisión:** ELIMINAR esa línea del media query en `estilos.css` (la navbar
de Bootstrap ya colapsa sola en `<992px`, no necesita ayuda de un media
query propio).

### Choque 5 — Regla CSS huérfana: `.form-group` en contacto.html
Al migrar el formulario de contacto al grid de Bootstrap (`row g-3` +
`col-12 col-md-6`), se quitaron los `<div class="form-group">` que envolvían
cada campo. La regla `.form-group input, .form-group textarea { width:100%; ... }`
del `<style>` interno de `contactoc2.html` quedó sin ningún elemento que
coincida.

**Decisión:** ELIMINAR esa regla del `<style>` de `contactoc2.html` — ahora
el ancho y el padding de los campos los da la clase `form-control` de
Bootstrap.

