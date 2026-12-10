# Guía para revisar el ritmo de las landings

Usá la variante [centrada](centered-cards-design.md) como referencia de comparación, no como regla para todas las landings. El ajuste vive en [su página](../src/pages/index.astro); no cambió los tokens del sistema compartido ni las otras variantes.

## Qué cambió en la variante centrada

Medidas de referencia con una raíz de 16 px. Escritorio corresponde a `lg` (desde 1024 px con la configuración actual).

| Relación | Antes | Móvil y tablet | Escritorio |
|---|---:|---:|---:|
| Título de sección | 24 px | 26 px (+2) | 36 px (+12) |
| Entre secciones comunes | 48 px | 40 px (−8) | 56 px (+8) |
| Entre Misión y Visión | 48 px | 32 px (−16) | 40 px (−8) |
| Padding vertical de la banda de Servicios, por lado | 48 px | 24 px (−24) | 32 px (−16) |
| Separación exterior después del hero | 0 px | 24 px (+24) | 32 px (+32) |

El banner conserva su separación inferior **dentro** del hero (30 px). Con el nuevo margen exterior quedan **54 px en móvil y 62 px en escritorio** entre el banner y el inicio de la primera sección de contenido. La banda de Servicios mantiene el fondo de borde a borde; sus transiciones combinan la separación entre secciones con el padding interno, no dos márgenes equivalentes.

**Sin cambios:** tamaño fluido del título principal, 16 px entre ícono y título, texto del brochure, grillas 6/6 de Misión, Visión y Valores, y títulos fijos en escritorio. Misión y Visión suman divisores internos; Quiénes somos y Nuestra Trayectoria incorporan una grilla de texto e imagen pendiente.

## Cómo comparar otra landing

1. Abrí cada versión al mismo ancho. Empezá por 390 px y 1280 px; probá también 320 px por los títulos largos y 1024 px por el cambio de grilla.
2. Medí tres distancias por separado: espacio entre secciones, padding interno de cada banda y distancia del título a su contenido. Si dos valores se suman, anotá el total visible.
3. Compará el título principal, los títulos de sección y sus íconos. Revisá dónde quiebran «Nuestros Servicios» y «Nuestra Trayectoria», sin asumir que un tamaño sirve para todas las variantes.
4. Hacé scroll por el hero, Servicios, Misión–Visión y Valores. Mirá si los cambios de fondo marcan una transición clara, si las secciones relacionadas se leen juntas sin confundirse y si los títulos fijos se sueltan al terminar su sección.
5. Registrá el ajuste local y su motivo antes de tocar un token compartido.

| Variante / ancho | Qué se midió | Antes → propuesta | Decisión y motivo |
|---|---|---|---|
| | | | |

**Estado:** la comparación visual en navegador queda pendiente. La tabla documenta los valores implementados, no una medición visual de las otras landings.
