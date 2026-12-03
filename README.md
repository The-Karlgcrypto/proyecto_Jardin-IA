# JardinIA

Aplicacion web para consultar informacion y cuidados de plantas mexicanas.

## Requisitos

- Node.js
- npm

## Instalacion y uso

Desde esta carpeta, instala las dependencias definidas en `package-lock.json`:

```sh
npm ci
```

Inicia el servidor de desarrollo:

```sh
npm run dev
```

Comprueba el proyecto antes de publicar cambios:

```sh
npm run lint
npm run build
```

## Git

Usa esta carpeta como raiz del repositorio. `node_modules/`, `dist/` y otros
archivos generados o locales estan excluidos en `.gitignore`; no los agregues al
repositorio. Conserva `package-lock.json` para que otros puedan instalar las
mismas versiones de dependencias con `npm ci`.
