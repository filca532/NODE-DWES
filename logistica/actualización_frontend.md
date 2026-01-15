# Actualización automática del frontend estático

## Por qué `nodemon` no actualiza `public`

Tu `script` de desarrollo actual es:

```json
"dev": "nodemon --exec ts-node src/index.ts"
```

Ese comando reinicia el backend (`src/index.ts`) cuando cambian archivos del proyecto, pero no ejecuta `tsc` para compilar `src/frontend.ts` a `public/script.js`. Por eso, editar `src/frontend.ts` no genera automáticamente `public/script.js`.

A continuación explico tres opciones prácticas para que los cambios en `src/frontend.ts` se vean reflejados en `public/script.js` (sólo explico; no ejecuto nada):

---

## Opción A — `tsc --watch` (recomendado, simple)

Usar el modo `watch` del compilador TypeScript hace que el fichero se recompilen automáticamente al guardar.

Ejemplo de script para `package.json`:

```json
"build:frontend": "tsc -p tsconfig.frontend.json",
"watch:frontend": "tsc -p tsconfig.frontend.json --watch"
```

Comando para ejecutar en una terminal:

```bash
npm run watch:frontend
```

Ventajas: sencillo, fiable y ligero. Inconveniente: no recarga el navegador por sí solo; hay que recargar manualmente la página para ver los cambios.

---

## Opción B — `tsc --watch` + servidor con recarga (mejor UX)

Combina la recompilación automática con un servidor que recargue el navegador cuando `public/script.js` cambie.

Instalación (opcional):

```bash
npm i -D live-server
```

Scripts sugeridos:

```json
"watch:frontend": "tsc -p tsconfig.frontend.json --watch",
"serve:public": "live-server public --port=8080 --open=./index.html"
```

Flujo: abrir dos terminales y ejecutar:

```bash
npm run watch:frontend
npm run serve:public
```

`live-server` recarga la página automáticamente cuando detecta cambios en archivos estáticos (incluido `public/script.js`). Alternativas: `browser-sync`, `vite`, `webpack-dev-server`.

---

## Opción C — usar `nodemon` para recompilar (posible, menos idiomático)

Puedes pedir a `nodemon` que observe el archivo TypeScript del frontend y ejecute la compilación cada vez que cambie. Esto hace la recompilación automática pero no la recarga del navegador.

Ejemplo de script:

```json
"watch:frontend-nodemon": "nodemon --watch src/frontend.ts --exec \"npm run build:frontend\" --ext ts"
```

Comando:

```bash
npm run watch:frontend-nodemon
```

Inconveniente: `nodemon` está pensado para reiniciar procesos Node; usarlo solo para lanzar `tsc` es válido pero menos habitual que `tsc --watch`.

---

## Fragmentos completos sugeridos para `package.json`

Pegar en la sección `scripts` de `package.json` (ejemplo):

```json
{
	"build:frontend": "tsc -p tsconfig.frontend.json",
	"watch:frontend": "tsc -p tsconfig.frontend.json --watch",
	"serve:public": "live-server public --port=8080 --open=./index.html",
	"watch:frontend-nodemon": "nodemon --watch src/frontend.ts --exec \"npm run build:frontend\" --ext ts"
}
```

> Nota: `build:frontend` ya existe en tu `package.json`; `watch:frontend` y `serve:public` son adiciones recomendadas.

---

## Flujo recomendado (rápido)

1. Ejecuta `npm run watch:frontend` para que `tsc` recomponga `public/script.js` cada vez que guardes `src/frontend.ts`.
2. Abre `public/index.html` en el navegador o, para recarga automática, ejecuta `npm run serve:public` en otra terminal.

Así obtienes recompilación inmediata y (si usas `live-server`) recarga automática en el navegador.

---

## Resumen corto

- `nodemon` tal cual no recompila `src/frontend.ts`.
- Para recompilación automática usa `tsc --watch`.
- Para recarga automática del navegador añade `live-server` (o `browser-sync`).
