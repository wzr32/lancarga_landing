# LANCARGA · Variante clásica split screen

Esta variante parte de la [guía del sistema visual](design-system.md), pero su composición no forma parte del sistema base.

- [La portada](../src/pages/index.astro) reutiliza [`SplitSection`](../src/components/SplitSection.astro) para alternar texto e imagen en escritorio. En pantallas angostas se apilan, con texto primero.
- La barra superior y el pie muestran el nombre «Lancarga» junto al isotipo. Por debajo de `lg`, la barra superior muestra solo esa marca: oculta los enlaces sin agregar un menú. El hero usa como altura mínima `100dvh` menos la altura medida de la barra; las demás secciones tienen un mínimo de `100dvh`. Todas pueden crecer si el contenido no entra.
- En escritorio, el título de portada llega a 112 px y los de sección usan 50 px. Los tamaños de tablet y móvil son provisionales.
- Los títulos de sección, salvo el de portada, llevan una base del ancho del texto en dorado apagado: separación de 8 px, altura de 5 px e inclinación horizontal de 20°.
- La portada y los paneles de sección usan fotografías ilustrativas de logística aérea. Las fotos cubren sus paneles con recorte centrado. **¿Quiénes somos?**, **Misión / Visión** y **Valores** ocupan tres bloques split independientes. Misión y Visión comparten el segundo bloque, con títulos del mismo tamaño que los de sección (50 px en escritorio), sin definir una escala de subtítulos. El contenido reproduce las páginas 2–5 de `Brochure Lancarga .pdf` en [`AboutCopy`](../src/components/AboutCopy.astro).
- **Nuestros Servicios** y **Nuestra Trayectoria** muestran dos párrafos cortos de Lorem ipsum por sección, marcados como texto provisional. Reemplazarlos con el contenido aprobado antes de publicar. El CTA sigue pendiente.
- **Contacto** reproduce los datos de muestra de la página 8 del brochure como texto sin enlaces y con el aviso «Datos de contacto no confirmados». Verificarlos y reemplazar el teléfono de muestra antes de publicar.

## Pendiente: resolución y recorte de las fotos

Buscar fotos con proporción y resolución adecuadas para los paneles o preparar recortes responsive a partir de los originales actuales. Como referencia, a 1280 × 900 px los paneles de sección miden unos 640 × 899 px, mientras que en móvil suelen ser más anchos que altos. Revisar ambos formatos y exportar las variantes sin ampliar más allá del detalle del original; si no alcanza, reemplazar la foto por una versión de mayor resolución.
