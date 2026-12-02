# VinCora — Vínculos de Corazón y Desarrollo Saludable (Iquitos - Loreto, Perú)

Plataforma educativa interactiva estructurada con **React**, **JavaScript**, **CSS (Tailwind CSS)**, **HTML** y **Node.js (Express + Vite)**, lista para trabajar en local o subir a **Git**.

## Estructura del proyecto

```text
├── index.html                  # HTML principal (punto de entrada de Vite)
├── package.json                # Dependencias y scripts de Node.js
├── vite.config.js              # Configuración de Vite y proxy /api para desarrollo
├── tailwind.config.js          # Paleta personalizada de VinCora y fuentes
├── postcss.config.js           # Configuración de PostCSS
├── .gitignore                  # Ignora node_modules, dist, data local y logs en Git
├── public/
│   └── favicon.svg             # Ícono de VinCora
├── server/
│   └── index.js                # Servidor Node.js (Express): API /api y archivos estáticos dist/
└── src/
    ├── main.jsx                # Punto de entrada de React
    ├── App.jsx                 # Composición principal de la aplicación
    ├── index.css               # Estilos Tailwind + glassmorphism, aurora y animaciones
    ├── assets/
    │   └── vincora-logo.jpg    # Logotipo de VinCora
    ├── data/
    │   └── vincoraData.js      # Datos de cuestionarios, termómetro, mitos, directorio y guías
    ├── utils/
    │   └── storage.js          # Sanitización, firma de integridad localStorage y cliente API
    └── components/
        ├── Header.jsx
        ├── FloatingDock.jsx
        ├── HeroSection.jsx
        ├── HabitsAndCommunicationSection.jsx
        ├── ThermometerSection.jsx
        ├── ResponsibilityAndMythsSection.jsx
        ├── DevelopmentStagesSection.jsx
        ├── RegistrationSection.jsx
        ├── DirectorySection.jsx
        ├── ToolboxSection.jsx
        ├── Footer.jsx
        ├── CalmPauseWidget.jsx
        ├── ResourceModal.jsx
        ├── ServiceModal.jsx
        └── Toast.jsx
```

## Requisitos

- **Node.js** 20 o superior
- **npm** 10 o superior

## Instalación y ejecución en local

```bash
npm install
```

### Modo desarrollo (Frontend React + Backend Node)

En una terminal inicia el servidor Node.js:

```bash
npm run server
```

En otra terminal inicia Vite:

```bash
npm run dev
```

### Modo producción con Node.js

Compila el frontend React y sirve todo desde Node.js en `http://localhost:3001`:

```bash
npm run build
npm start
```

## Notas para subir a Git y desplegar

- `node_modules/`, `dist/` y `data/` están incluidos en `.gitignore` para no subirse al repositorio.
- En hospedajes con **Node.js** (Render, Railway, Fly.io, VPS), el comando de compilación es `npm run build` y el de inicio es `npm start`.
- Si se publica únicamente el frontend estático (`dist/`), el formulario de inscripciones sigue funcionando usando `localStorage` con firma de integridad de forma automática.

