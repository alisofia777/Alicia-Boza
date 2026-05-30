# Portafolio Alicia Boza — Guía de Uso

## Estructura de archivos

```
alicia-boza/
├── index.html     ← Estructura y contenido de la página
├── style.css      ← Todos los estilos y colores
├── script.js      ← Animaciones e interacciones
├── images/        ← Coloca AQUÍ todas tus imágenes
├── assets/        ← Fuentes u otros recursos
└── README.md      ← Esta guía
```

---

## Cómo publicar el sitio

### Opción 1 — GitHub Pages (gratis)
1. Crea una cuenta en github.com
2. Crea un repositorio nuevo
3. Sube todos los archivos
4. Ve a Settings → Pages → Branch: main
5. Tu sitio estará en: `tuusuario.github.io/nombre-repo`

### Opción 2 — Netlify (gratis y muy fácil)
1. Ve a netlify.com
2. Arrastra y suelta la carpeta completa
3. ¡Listo! Te da una URL automáticamente

### Opción 3 — Hosting tradicional
1. Contrata un hosting (ej: Hostinger, SiteGround)
2. Sube los archivos por FTP (FileZilla)

---

## Cómo editar el contenido

### Cambiar imágenes
1. Coloca tus imágenes en la carpeta `/images/`
2. Abre `index.html`
3. Busca los comentarios `*** CAMBIA ESTA IMAGEN ***`
4. Reemplaza la URL de Unsplash por: `images/tu-imagen.jpg`

**Tamaños recomendados:**
- Hero principal: 1920×1080px
- Tarjetas de proyectos: 800×1000px
- Retrato sobre mí: 600×800px
- Proceso: 800×600px

### Cambiar textos
- Abre `index.html` y busca los comentarios `*** CAMBIA ESTE TEXTO ***`
- Todos los textos están claramente marcados

### Cambiar colores
- Abre `style.css`
- Ve a la sección `1. VARIABLES Y TOKENS DE DISEÑO` (al inicio del archivo)
- Cambia los valores hexadecimales de los colores:
  ```css
  --color-crema:    #F2EDE4;   /* Fondo principal */
  --color-coral:    #D4654A;   /* Color de acento */
  --color-petroleo: #1D3A3F;   /* Azul profundo */
  ```

### Cambiar tipografías
1. Ve a fonts.google.com y elige tus fuentes
2. Copia el enlace de importación y reemplázalo en `index.html`
3. En `style.css`, actualiza las variables:
   ```css
   --font-serif: 'Tu Fuente Serif', serif;
   --font-sans:  'Tu Fuente Sans', sans-serif;
   ```

### Agregar nuevos proyectos
1. En `index.html`: Copia un bloque `.proyecto-card` y pega uno nuevo
2. En `script.js`: Agrega los datos del proyecto al objeto `PROYECTOS_DATA`
3. Coloca la imagen en `/images/`

---

## Activar el formulario de contacto

El formulario actualmente simula el envío. Para recibir emails reales:

### Con Formspree (gratis hasta 50 emails/mes)
1. Ve a formspree.io
2. Crea una cuenta y un nuevo formulario
3. En `index.html`, agrega al `<form>`:
   ```html
   <form action="https://formspree.io/f/TUCODIGO" method="POST">
   ```
4. En `script.js`, elimina la simulación y deja que el form haga submit normal

---

## Soporte para navegadores

Compatible con:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Chrome Mobile, Safari iOS

---

## Créditos

Diseño y desarrollo: [Tu nombre / agencia]
Para: Alicia Boza — Realizadora Multidisciplinaria
Lima, Perú · 2024
