# Cómo echar a andar esto

Este proyecto ahora es una app de **React** (antes era HTML/CSS plano). El
diseño de Figma que habías pegado en `index.html` se convirtió en
componentes de React dentro de `src/components/`.

## 1. Primera vez

Abre la carpeta en VS Code, abre la terminal (Ctrl + ñ) y corre:

```bash
npm install
```

## 2. Correrlo

```bash
npm run dev
```

Se abre solo en http://localhost:5173 y se recarga cada vez que guardas.
Para pararlo: Ctrl + C en la terminal.

## Estructura

```
mi-proyecto/
├── index.html                    ← entrada de Vite (casi vacío, monta React)
├── styles.css                    ← todo el CSS del diseño (sigue en la raíz)
├── src/
│   ├── main.jsx                  ← arranca React y monta <App />
│   ├── App.jsx                   ← arma la página completa uniendo los componentes
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── IntroFeatureCards.jsx
│       ├── KeyFeaturesIntro.jsx
│       ├── DoctorsShowcase.jsx
│       ├── AppointmentsShowcase.jsx
│       ├── EmployeesShowcase.jsx
│       ├── DepartmentsPreview.jsx
│       ├── DashboardShowcase.jsx
│       ├── Testimonials.jsx
│       ├── Pricing.jsx
│       ├── FAQ.jsx
│       ├── CTASection.jsx
│       └── Footer.jsx
├── public/
│   └── assets/                   ← imágenes exportadas de Figma (ya extraídas)
├── figma-export-original.html.bak ← el HTML crudo que pegaste, de respaldo
├── vite.config.js
└── package.json
```

Cada componente devuelve el mismo HTML que tenía esa sección en el export
original, solo que como JSX (`class` → `className`, etc.). Las clases CSS
(`container-3-4-0`, `text-6-7-1`, etc.) son las mismas que ya estaban en
`styles.css`, así que no hace falta tocar el CSS para que un componente
tome sus estilos — solo agrégale la clase que ya existe.

## Si el diseño se ve incompleto

El export original del plugin de Figma (antes de convertir a React) ya
tenía partes sin terminar — por ejemplo el menú de arriba se corta en
varias líneas y el widget de calendario del hero no se ve completo. Eso
no lo causó la conversión a React: es así desde el HTML/CSS que pegaste
(`figma-export-original.html.bak` se ve igual de incompleto si lo abres
solo, sin React). Si quieres que se vea igual al diseño de Figma al
100%, el siguiente paso es revisar `styles.css` clase por clase contra
Figma — dilo y seguimos por ahí.

## Las imágenes

Ya se extrajeron automáticamente las imágenes que venían incrustadas en
el HTML (en base64) a archivos reales dentro de `public/assets/`. Si en
Figma agregas o cambias una imagen, expórtala (selecciona la capa →
panel derecho abajo → Export → PNG o SVG), guárdala en `public/assets/`
y referénciala en el componente correspondiente así:

```jsx
<img src="/assets/logo.png" alt="" />
```

## Las fuentes

El diseño usa **Lexend** y **Syne** (Google Fonts). Ya están cargadas en
el `<head>` de `index.html` con los pesos que usa `styles.css` (300/400/600
para Lexend, 400/600/700 para Syne). Si Figma usa otra fuente más
adelante, cambia ese link.

## Cuando quieras subirlo

```bash
npm run build
```

Te deja todo comprimido y optimizado en `dist/`. Esa carpeta la arrastras a
Netlify Drop (app.netlify.com/drop) o la subes a Vercel y queda online.

Para probar el build antes de subirlo:

```bash
npm run preview
```

## Ojo

El diseño sigue viniendo con `position: absolute`/`relative` y anchos
fijos en px, tal como lo exportó el plugin de Figma. Se ve idéntico a
Figma en un monitor del mismo ancho, pero en celular queda desarmado. Si
necesitas que sea responsive vas a tener que reescribir esos bloques con
flexbox o grid a mano — eso aplica igual en React que en HTML plano.
