# Mojino

Sitio web de presentación para Mojino, un espacio de hospitalidad boutique en Álamos, Sonora. La página presenta el hotel, sus servicios, su propuesta y sus datos de contacto.

## Tecnologías

- [React 18](https://react.dev/) para la interfaz.
- [TypeScript](https://www.typescriptlang.org/) para el tipado estático.
- [Vite](https://vite.dev/) como servidor de desarrollo y herramienta de compilación.
- CSS para los estilos y el diseño adaptable.
- Google Fonts (Lato y Playfair Display) para la tipografía.

## Requisitos

- [Node.js](https://nodejs.org/) 18 o posterior.
- npm, incluido con Node.js.

## Instalación y desarrollo

Clona el repositorio y entra en la carpeta del proyecto:

```bash
git clone <URL_DEL_REPOSITORIO>
cd mojino
```

Instala las dependencias y arranca el servidor de desarrollo:

```bash
npm ci
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador. El servidor actualiza la página al guardar cambios.

## Compilación de producción

Para comprobar los tipos y generar la versión optimizada:

```bash
npm run build
```

Los archivos de salida se crean en `dist/`. Para probar esa compilación localmente:

```bash
npm run preview
```

## Estructura del proyecto

```text
.
├── public/
│   └── ISOTIPO.png    # Archivos estáticos copiados directamente a la compilación
├── src/
│   ├── App.tsx         # Contenido y componentes de la página
│   ├── main.tsx        # Punto de entrada de React
│   └── styles.css      # Estilos
├── index.html          # Documento HTML principal
└── package.json        # Dependencias y comandos npm
```

Los archivos estáticos que se solicitan desde la raíz del sitio (por ejemplo, `/ISOTIPO.png`) deben colocarse en `public/`. Vite los copia a la raíz del directorio de compilación (`dist/`).

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run build` | Verifica TypeScript y compila para producción. |
| `npm run preview` | Sirve localmente la compilación de `dist/`. |
