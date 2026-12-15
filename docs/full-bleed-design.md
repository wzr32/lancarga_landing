# LANCARGA · Variante full bleed

La [guía del sistema visual](design-system.md) sigue siendo la base compartida. Esta variante cambia la composición, no la paleta, las tipografías ni el contenido aprobado.

- El [hero](../src/components/FullBleedHero.astro) se extiende de borde a borde y ocupa la altura disponible: `100dvh` menos la altura real de la barra de navegación, incluso si el menú se reparte en varias líneas. «Logística aérea» va sobre el fondo; la ilustración provisional no representa rutas reales. Reemplazarla cuando haya una imagen aprobada.
- Debajo, [las secciones](../src/pages/index.astro) comparten los márgenes del contenido del hero. Los bloques conservan un ancho de lectura acotado sobre fondo blanco: ¿Quiénes somos?, Servicios, Misión, Visión, Valores, Trayectoria y Contacto. Misión y Visión tienen su propio bloque y enlace de navegación.
- Visión se alinea a la derecha y Trayectoria se centra. Servicios centra el título y el texto introductorio. Valores usa una grilla de dos columnas y dos filas, y Contacto deja el título a la izquierda y los datos a la derecha. Las grillas se apilan en pantallas angostas.
- Los marcadores de imagen son específicos de cada bloque: uno a la derecha en ¿Quiénes somos?, un bento de tres en Servicios, uno a la derecha del texto de Misión, otro a la izquierda del texto de Visión, y un fondo desenfocado de borde a borde en Trayectoria. Solo el texto de Trayectoria respeta los márgenes de lectura. No representan servicios ni rutas reales.
- Los divisores dorados de las secciones pasan de 1 a 3 px. Debajo de los títulos de sección hay un línea dorada de 2 px, con 4 px de separación del texto. El título del hero conserva su tratamiento.
- Se conservan los textos del brochure y los marcadores de la variante clásica. Los datos de contacto no confirmados se muestran sin enlaces. El CTA sigue sin definir.

**Criterio para móvil (incluidas las próximas variantes):** retirar las opciones visibles de la barra superior para que no crezca en varias filas. En esta variante, un ícono abre un menú a pantalla completa con fondo dorado, enlaces blancos centrados y divisores blancos, sin aumentar la altura de la barra. Queda pendiente aplicar el mismo criterio a la variante clásica en `split-screen-design`.

La barra superior y el pie muestran el nombre «Lancarga» junto al isotipo. Se conserva el acceso al menú móvil.

## Criterio para revisar los otros conceptos visuales

Compará el título del hero (`H1`) con los títulos de sección (`H2`) en móvil, tablet y justo antes y después de `lg`. En esta variante la jerarquía se invertía en tablet: a 768 px se veía un H1 de aproximadamente 42 px frente a H2 de 44 px. Por debajo de `lg`, redujimos los H2 en `0.625rem` (10 px con una raíz de 16 px): pasan de 32–44 px a 22–34 px. Este ajuste no modifica el H1, los H2 de escritorio estándar (50 px) ni los textos. Verificá los tamaños de cada concepto antes de trasladar el ajuste; no lo apliques al sistema compartido.

## Pantallas amplias (2560×1440 y 3840×2160)

A partir de `128rem` (2048 px con raíz de 16 px), solo esta variante amplía el marco interior, los títulos, el texto y el espaciado de las secciones. A 2560 y 3840 px el marco pasa a 1536 y 2112 px, respectivamente; el ancho de lectura sigue acotado en caracteres. Las fotos de las secciones y el bento ganan altura mínima sin cambiar el recorte ni la disposición. El hero conserva la altura disponible del viewport y no se fijan alturas para las secciones.

Desde ese mismo umbral, la barra superior escala de forma fluida: a 2560×1440 el isotipo mide 44 px de alto, el nombre «Lancarga» usa 22 px y los enlaces usan 18 px; a 3840×2160 pasan a 60, 28 y 24 px, respectivamente. En 1920×1080 y móvil se conservan los tamaños de 36 px para el isotipo y 18 px para el nombre, y los enlaces de escritorio siguen en 14 px a 1920×1080. La barra crece sin altura fija, el hero sigue llegando al borde inferior del viewport y el pie no cambia.

Con la página sirviéndose en `http://127.0.0.1:4322/`, ejecutá `node scripts/check-full-bleed-wide-layout.mjs` para comprobar tamaños, alineación y desbordamiento en ambos formatos amplios, 1920×1080 y móvil. Usa Firefox por defecto; con otro navegador compatible con WebDriver BiDi basado en Firefox, indicá su ejecutable en `BROWSER`. Pasá otra URL local como primer argumento si el puerto es distinto.

Para previsualizar, ejecutá `pnpm dev` y abrí `/`. Esta variante no reemplaza la rama `split-screen-design`.
