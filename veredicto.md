Grupo 3 — Cañari, Lopez, Hancco, Ccarita,Perena

## Recomendación del equipo

Para **este** proyecto recomendamos un enfoque **híbrido**, no "todo
Bootstrap" ni "todo CSS puro". Las 208 → 177 líneas de CSS propio muestran
que Bootstrap sí nos ahorró código real en navegación y grid: la navbar nos
costó 4 clases y nos dio collapse animado y navegación por teclado, algo que
el header artesanal de la S13 no tenía. Eso justifica usar Bootstrap en
**navegación, grid del catálogo y formularios**, donde el componente
estándar es más robusto que reinventarlo.

Sin embargo, mantenemos nuestro CSS propio para el **hero banner**, las
**tarjetas de producto** y los **botones** (`.btn-add`, `.btn-view`,
`.btn-pay`), porque ahí está la identidad visual de Volcantech (gradientes,
animación `pulseGlow`, colores de marca) y Bootstrap no aporta nada que no
tuviéramos ya. Esto también evita el costo no medible de **depender de un
tercero**: los +13 KB de requests y los ~307 KB extra de framework solo se
justifican donde realmente ahorran trabajo de mantenimiento, no en cada
componente del sitio. Para un catálogo de 6 páginas como este, esa mezcla da
el mejor balance entre velocidad de desarrollo, accesibilidad ganada
(teclado, ARIA) e identidad de marca conservada.
