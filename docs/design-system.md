# LANCARGA · Guía visual de partida

**Usar la paleta del brochure, sin ámbar.** Los tokens están en [el tema de Tailwind](../src/styles/design-system.css). La muestra `/design-system/` se puede abrir al ejecutar `pnpm dev`. Para el contenido y los datos pendientes, consultá las [notas de arranque](../NOTAS.md).

## Paleta base

| Color | Valor | Uso |
|---|---|---|
| Azul marino | `#061C4C` | Titulares, texto sobre blanco y fondos oscuros. |
| Dorado apagado | `#A4916F` | Líneas y detalles decorativos. No usar como texto normal sobre blanco: no alcanza el contraste mínimo. |
| Blanco | `#FFFFFF` | Fondo de lectura y texto sobre marino. |

## Punto de partida para los bocetos

- **Tipografía:** Raleway para títulos (`font-brand-heading`) y Open Sans para el cuerpo (`font-brand-body`). La muestra usa titulares de 40–80 px, encabezados de sección de 24 px, cuerpo de 16 px y etiquetas de 14 px. Carga ambas familias desde Google Fonts y usa la sans del sistema si no están disponibles.
- **Espaciado:** escala de 8, 16, 24, 32 y 48 px.
- **Radios:** usar la escala nativa de Tailwind, sin crear un token de marca. La muestra usa `rounded-sm` en los botones.
- **Acciones:** usar un botón relleno solo cuando haya una acción principal definida y enlaces subrayados para la navegación secundaria. Sobre marino, un botón blanco con texto marino es una opción de la paleta base si el diseño lo necesita; no es un CTA aprobado.

## Antes de definir un CTA

Primero definí qué debe entender la persona al entrar, qué elemento debe captar su mirada y qué acción le conviene tomar después. Probá la jerarquía con composición, tamaño y espaciado, en móvil y escritorio, antes de decidir si hace falta un color de acento. «Consultar por un envío» fue un texto de muestra: todavía no están aprobados el CTA, su ubicación ni su destino.

## Nota: ámbar candidato, no aprobado

En la comparación, el ámbar `#F0B44C` hizo que el botón de muestra se distinguiera mejor. No es un color oficial del brochure y **no forma parte del sistema base ni se debe agregar al código**. Reconsiderarlo solo cuando estén definidos la acción principal y el orden de lectura de la pantalla.

Si se vuelve a probar sobre fondo marino, usar texto marino en el botón (contraste **8,87:1**), no blanco (**1,85:1**).
