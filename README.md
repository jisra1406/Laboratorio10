# Carteles UCR – Web Components

Proyecto de señalética universitaria construido con **Web Components nativos**.

## Tecnologías aplicadas

| Técnica           | Dónde se usa                                                    |
| ----------------- | --------------------------------------------------------------- |
| **Shadow DOM**    | `attachShadow({ mode: "open" })` en ambos componentes           |
| **Slots**         | Contenido intercambiable en títulos, mensajes, ítems y footer   |
| **Variables CSS** | Definidas en `:root` y consumidas con `var()` dentro del Shadow |
| **CSS Parts**     | Expuestos con `part=""` para estilización externa               |

---

## Slots disponibles

### `<poster-left>`

| Slot             | Descripción              | Default                    |
| ---------------- | ------------------------ | -------------------------- |
| `title-main`     | Texto del badge superior | `LA SEDE`                  |
| `title-sub`      | Texto del badge inferior | `TE ACOMPAÑA`              |
| `message-text`   | Párrafo del mensaje      | `El respeto no se negocia` |
| `message-strong` | Texto en negrita         | `¡Pará ya de acosar!`      |

**Atributo:** `image="ruta/imagen.png"` para cambiar la figura.

### `<sign-right>`

| Slot     | Descripción                         |
| -------- | ----------------------------------- |
| `item`   | Cada `<li>` de la lista (repetible) |
| `footer` | Texto del pie del cartel            |

---

## CSS Parts disponibles

Usa `::part()` desde el CSS global para estilizar el interior del Shadow DOM:

```css
/* Cambiar el fondo del poster */
poster-left::part(poster) {
  background: #ffe066;
}

/* Cambiar el estilo del badge principal */
poster-left::part(title-main) {
  background: #e63946;
  border-radius: 0;
}

/* Cambiar el footer del sign */
sign-right::part(footer) {
  background: #0d3b66;
  color: white;
  font-size: 24px;
}

/* Cambiar el contenedor principal del sign */
sign-right::part(sign) {
  background: linear-gradient(180deg, #1a1a2e, #16213e);
}
```

**Parts expuestos por `<poster-left>`:** `poster`, `title`, `title-main`, `title-sub`, `message`, `people`

**Parts expuestos por `<sign-right>`:** `sign`, `list`, `footer`

---

## Cómo personalizar las variables CSS

Las variables están definidas en `:root` dentro de `src/styles.css`.
Para modificar el aspecto del sitio **sin tocar los componentes**, simplemente sobreescribe las variables:

```css
/* En tu styles.css o en un <style> en el HTML */
:root {
  /* ── PosterLeft ─────────────────────── */
  --poster-bg: #fff3cd; /* Fondo del poster */
  --poster-title-main-bg: #e63946; /* Color del badge "LA SEDE" */
  --poster-title-main-color: #ffffff; /* Texto del badge principal */
  --poster-title-sub-bg: #457b9d; /* Color del badge "TE ACOMPAÑA" */
  --poster-title-sub-color: #ffffff; /* Texto del badge sub */
  --poster-message-color: #333333; /* Color del texto del mensaje */

  /* ── SignRight ──────────────────────── */
  --sign-bg-top: #1d3557; /* Color superior del degradado */
  --sign-bg-bottom: #457b9d; /* Color inferior del degradado */
  --sign-item-hover-bg: #e63946; /* Fondo al pasar el mouse por un ítem */
  --sign-border-color: rgba(
    255,
    255,
    255,
    0.2
  ); /* Línea divisora entre ítems */
  --sign-footer-bg: #1d3557; /* Fondo del footer */
  --sign-footer-color: #ffffff; /* Texto del footer */
}
```

> Las variables CSS son heredadas hacia el Shadow DOM porque los componentes
> las consumen con `var(--nombre, valor-fallback)`. Si la variable no existe
> en el host, se usa el valor por defecto indicado.

---

## Ejemplo de personalización completa

```html
<style>
  :root {
    --poster-bg: #1a1a2e;
    --poster-title-main-bg: #e94560;
    --poster-message-color: #ffffff;
    --sign-bg-top: #16213e;
    --sign-bg-bottom: #0f3460;
    --sign-item-hover-bg: #e94560;
  }
</style>

<poster-left image="./assets/otra-persona.png">
  <span slot="title-main">NUEVA SEDE</span>
  <span slot="title-sub">TE PROTEGE</span>
  <span slot="message-text">Juntos construimos respeto</span>
  <strong slot="message-strong">¡Di no a la violencia!</strong>
</poster-left>
```
