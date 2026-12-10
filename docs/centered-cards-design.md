# LANCARGA · Variante centrada con cards

Esta variante mantiene los [tokens compartidos](design-system.md). La página prueba un fondo marfil cálido `#F5F1E8`, sin card ni marco exterior. El titular usa azul marino y la card visual usa marino con texto blanco. El dorado apagado `#A4916F` se reserva para detalles decorativos, no para texto sobre el fondo marfil.

## Radios de la composición

| Elemento | Pantallas angostas | Pantallas anchas |
|---|---:|---:|
| Card visual | 24 px (`rounded-3xl`) | 32 px desde `sm` y 48 px desde `lg` |

Solo la card visual en escritorio usa un valor propio (`rounded-[3rem]`). No se agregan tokens globales de radio.

## Uso

La barra superior y el pie muestran el nombre «Lancarga» junto al isotipo, sin agregar un menú.

La altura mínima de la portada es `100dvh` menos la altura de la barra superior y el margen superior de la página. En pantallas bajas, la sección puede crecer sin recortar el contenido. El banner se alinea al fondo de la sección con 30 px de separación y conserva sus alturas mínimas de 256 px, 384 px desde `sm` y 448 px desde `lg`. Usa [`CenteredCard`](../src/components/CenteredCard.astro) con `kind="media"`: marco marino, recorte para la imagen y pie blanco. La imagen de portada es un marcador original. El titular y el bloque visual reproducen la jerarquía de la referencia sin copiar su marca ni agregar un CTA.

Las secciones se apilan en una sola columna, con el texto del brochure en azul marino directamente sobre el fondo marfil. En esta variante, los títulos de sección usan 26 px en pantallas angostas y 36 px desde `lg`. Llevan un ícono decorativo a la izquierda, centrado verticalmente y separado 16 px. Consultá la [guía de revisión de landings](landing-review-guide.md) para ver las diferencias respecto del ritmo anterior y cómo compararlas con otras versiones. Nuestros Servicios y Nuestra Trayectoria reutilizan los dos párrafos de muestra, rotulados como «Texto provisional». Contacto muestra los datos del brochure como texto sin enlaces y los marca como no confirmados.

Desde `lg`, Valores usa dos columnas iguales: a la izquierda, el título fijo durante el desplazamiento de la sección; a la derecha, los cuatro valores siempre visibles. Misión y Visión son dos secciones independientes con la misma grilla invertida: texto a la izquierda, dividido por líneas doradas como en Valores, y título a la derecha. En pantallas angostas, las tres muestran el título arriba y se desplazan normalmente.

Quiénes somos y Nuestra Trayectoria muestran texto alineado a la izquierda y una imagen pendiente al lado desde `lg`; en móvil, la imagen queda debajo. La card azul marino de Nuestra Trayectoria incluye el título en blanco y conserva los márgenes de la página. Nuestros Servicios mantiene el título centrado, los párrafos justificados y el fondo dorado de borde a borde. Contacto centra el título y distribuye Teléfono, Operaciones y Comercial en tres columnas desde `sm`.

## Retomar la variante

- Rama de trabajo: `centered-cards-design`, creada desde `develop`. Abrí `/` con `pnpm dev`; la muestra del sistema base sigue en `/design-system/`.
- El build y la comprobación de la vista local pasaron. Queda pendiente revisar visualmente escritorio y móvil.
- Antes de publicar: reemplazar las imágenes y los textos de muestra, confirmar los datos de contacto y definir el CTA. Si se agrega navegación, mantener la barra móvil compacta, como en la variante full bleed.

## Presentación al cliente

Presentar tres alternativas de diseño: `centered-cards-design`, `full-bleed-design` y `split-screen-design`. Usar la [guía de revisión de landings](landing-review-guide.md) para compararlas en escritorio y móvil al mismo ancho. Mostrar esta variante como propuesta visual: las imágenes y los textos provisionales, los datos de contacto no confirmados y el CTA pendiente no representan una versión lista para publicar.
