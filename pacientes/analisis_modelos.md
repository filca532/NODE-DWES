# Análisis de modelos de interacción: síncrono, asíncrono, frontend estático y frontend dinámico

## Resumen
Este documento compara en profundidad cuatro formas de interacción usuario–programa usadas en los ejercicios del repositorio:
1. Consola síncrona (bloqueante).
2. Consola asíncrona (no bloqueante, `async/await`).
3. Frontend estático (UI + lógica en el cliente).
4. Frontend dinámico (cliente ↔ servidor; HTTP/WebSockets).

El objetivo es explicar características, ventajas, desventajas, implicaciones pedagógicas, riesgos y cuándo elegir cada modelo.

---

## 1) Interacción síncrona (consola bloqueante)
- Descripción: flujo lineal donde el programa espera cada entrada antes de continuar (ej.: `fs.readSync`, `prompt-sync`).
- Ventajas: simple, fácil de depurar y testear la lógica pura.
- Desventajas: bloquea el hilo, no apto para concurrencia.
- Casos de uso y pedagogía: inicio en programación, scripts y utilidades.

---

## 2) Interacción asíncrona (consola no bloqueante)
- Descripción: uso de APIs no bloqueantes (`readline` + Promises / `async/await`).
- Ventajas: enseña event loop y patrones reales de servidores.
- Desventajas: mayor complejidad en control de flujo y manejo de errores.
- Casos de uso y pedagogía: introducir `async/await`, testing asíncrono y patrones reactivos.

---

## 3) Frontend estático (lógica en el cliente)
- Descripción: HTML + JS/TS que se ejecuta en el navegador; el servidor sólo sirve archivos estáticos.
- Ventajas: feedback inmediato, fácil despliegue y buena UX para demos.
- Desventajas: lógica visible al cliente, no válido para secretos ni persistencia segura.

### Explicación del archivo `actualización_frontend.md`
En el repositorio hay un archivo `actualización_frontend.md` que explica por qué el `script` de desarrollo actual (`"dev": "nodemon --exec ts-node src/index.ts"`) no recompila el frontend y propone tres opciones para habilitar actualización automática del `public/script.js`:

- Opción A — `tsc --watch` (recomendado): añadir `"watch:frontend": "tsc -p tsconfig.frontend.json --watch"`. Recompila `src/frontend.ts` cada vez que se guarda; no recarga navegador.

- Opción B — `tsc --watch` + servidor con recarga (mejor UX): instalar `live-server` y ejecutar `watch:frontend` junto con `serve:public` (`live-server public --port=8080 --open=./index.html`) en otra terminal para recarga automática del navegador.

- Opción C — `nodemon` para recompilar: usar `nodemon --watch src/frontend.ts --exec "npm run build:frontend" --ext ts` para que `nodemon` dispare la compilación; menos idiomático que `tsc --watch`.

El archivo incluye fragmentos sugeridos para `package.json` y un flujo recomendado: ejecutar `npm run watch:frontend` y, opcionalmente, `npm run serve:public`.

---

## 4) Frontend dinámico (cliente ↔ servidor)
### Objetivo
Pasar de HTML+JS estático (`public`) a una arquitectura donde la UI pide resultados a un backend (API) que realiza las operaciones y devuelve JSON. Esto separa presentación y lógica de negocio, permite validación/registro centralizado y facilita escalado/despliegue.

### Arquitectura mínima propuesta
- Backend (API): servicio Node (Express/Fastify) con endpoint `POST /api/calc` que recibe `{ a, b, op }` y responde `{ result }` o `{ error }`.
- Frontend: SPA ligera (vanilla TS o framework) que hace `fetch('/api/calc', ...)` y muestra el resultado.
- Opcional: servir `public` desde el mismo servidor con `express.static('public')` para simplificar desarrollo.

### Flujo de datos (ejemplo)
1. Usuario introduce números y operación en la UI.
2. Frontend hace `POST /api/calc` con JSON `{ a, b, op }`.
3. Backend valida datos, calcula y responde `{ result }` o un error con código HTTP apropiado.
4. Frontend presenta el resultado o el mensaje de error.

### Ventajas e implicaciones
- Ventajas: validación centralizada; logs y métricas; historial/persistencia; API reutilizable por otros clientes; posibilidad serverless.
- Inconvenientes: mayor complejidad (CORS, despliegue, seguridad), latencia, necesidad de testing adicional.

### Consideración: cálculo en cliente vs servidor
- Cliente sólo: simple, sin latencia, suficiente para ejercicios locales.
- Servidor: necesario si quieres evitar manipulación local, persistir operaciones o compartir la API.

### Esquema técnico mínimo a implementar

#### Backend (TypeScript + Express) — ejemplo mínimo `src/server.ts`
```ts
import express from 'express';
import path from 'path';

type CalcRequest = { a: number; b: number; op: 'sum'|'sub'|'mul'|'div' };
type CalcResponse = { result?: number; error?: string };

const app = express();
app.use(express.json());

app.post('/api/calc', (req, res) => {
  const { a, b, op } = req.body as CalcRequest;
  const na = Number(a);
  const nb = Number(b);
  if (!Number.isFinite(na) || !Number.isFinite(nb)) {
    return res.status(400).json({ error: 'Invalid numbers' } as CalcResponse);
  }
  if (op === 'div' && nb === 0) {
    return res.status(400).json({ error: 'Division by zero' } as CalcResponse);
  }
  let result: number;
  switch (op) {
    case 'sum': result = na + nb; break;
    case 'sub': result = na - nb; break;
    case 'mul': result = na * nb; break;
    case 'div': result = na / nb; break;
    default: return res.status(400).json({ error: 'Invalid operation' } as CalcResponse);
  }
  return res.json({ result } as CalcResponse);
});

// Opcional: servir frontend estático desde el mismo servidor
app.use(express.static(path.join(process.cwd(), 'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
```

Notas:
- Puedes usar `ts-node` + `nodemon` en desarrollo: `nodemon --watch src --exec "ts-node src/server.ts"`.
- Para producción compila con `tsc` y ejecuta `node dist/server.js`.

#### Frontend — reemplazar lógica local por fetch
Ejemplo de snippet a usar en `public/script.js` o en `src/frontend.ts`:
```ts
async function callServer(a: number, b: number, op: string) {
  const res = await fetch('/api/calc', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ a, b, op })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Server error');
  return data.result;
}

btn.addEventListener('click', async () => {
  try {
    btn.disabled = true; // mostrar spinner si quieres
    const result = await callServer(Number(aInput.value), Number(bInput.value), 'sum');
    out.textContent = String(result);
  } catch (err) {
    out.textContent = String(err.message || err);
  } finally { btn.disabled = false; }
});
```

#### Tipos compartidos
Si quieres compartir tipos entre frontend y backend crea un módulo `src/types.ts` con:
```ts
export type CalcRequest = { a: number; b: number; op: 'sum'|'sub'|'mul'|'div' };
export type CalcResponse = { result?: number; error?: string };
```
Y usa via bundler/compilación o copiado en ambos lados según tu setup.

### Seguridad y buenas prácticas
- Validar entrada en servidor y devolver códigos HTTP apropiados (400 para bad request, 422 para semánticos).
- Manejar división por cero y errores con mensajes no sensibles.
- Si el API será pública: habilitar CORS controlado, rate limiting, sanitización, TLS y autenticación (JWT / sesiones) según necesidades.

### Desarrollo y despliegue
- Desarrollo local: ejecutar servidor con `nodemon` y compilar frontend con `tsc --watch` o usar un bundler (Vite) que sirva y recargue.
- Scripts `package.json` sugeridos:
```json
{
  "dev:server": "nodemon --watch src --exec \"ts-node src/server.ts\"",
  "build:frontend": "tsc -p tsconfig.frontend.json",
  "watch:frontend": "tsc -p tsconfig.frontend.json --watch"
}
```
- Despliegue: backend en Heroku/Render/Vercel (serverless) o VPS; frontend en hosting estático o servido por el backend.

### Tests y calidad
- Unit tests para las funciones de cálculo con Jest/Vitest.
- Tests de integración del endpoint con `supertest`.
- E2E opcional con Playwright/Cypress para verificar flujo UI→API.

### Recomendación didáctica para la práctica
1. Empezar con la versión cliente (ya disponible en `public`).
2. Añadir backend simple `POST /api/calc` y comprobar con `curl`/Postman.
3. Cambiar frontend para usar `fetch` hacia el endpoint y comparar comportamientos (latencia, errores, logs).
4. Añadir validaciones y tests en el backend; opcionalmente persistir historial en un archivo o DB ligera (SQLite).

---

## Conclusión
Enseñar la progresión `síncrono → asíncrono → frontend estático → cliente‑servidor` facilita el aprendizaje incremental: se parte de la lógica pura y se agrega IO, asincronía, UX y finalmente seguridad y despliegue. Para este repo se recomienda mantener la lógica de negocio en módulos dentro de `src/` y disponer de scripts para `watch` del frontend y `dev` del servidor.
# Análisis de modelos de interacción: síncrono, asíncrono, frontend estático y frontend dinámico

## Resumen
Este documento compara en profundidad cuatro formas de interacción usuario–programa usadas en los ejercicios del repositorio:
1. Consola síncrona (bloqueante).
2. Consola asíncrona (no bloqueante, `async/await`).
3. Frontend estático (UI + lógica en el cliente).
4. Frontend dinámico (cliente ↔ servidor; HTTP/WebSockets).

El objetivo es explicar características, ventajas, desventajas, implicaciones pedagógicas, riesgos y cuándo elegir cada modelo.

---

## 1) Interacción síncrona (consola bloqueante)
- Descripción: flujo lineal donde el programa espera cada entrada antes de continuar (ej.: `fs.readSync`, `prompt-sync`).
- Ventajas:
  - Extremadamente simple de entender e implementar.
  - Ideal para introducir IO y control de flujo.
  - Fácil de depurar y de escribir tests unitarios para la lógica pura.
- Desventajas:
  - Bloquea el hilo de ejecución; no apto para tareas concurrentes o servidores.
  - Mala experiencia en aplicaciones interactivas reales.
- Complejidad: mínima.
- Seguridad / privacidad: baja superficie (todo local).
- Casos de uso: ejercicios iniciales, utilidades de consola, scripts de administración.
- Pedagogía: primera lección para separar la lógica pura de la IO.

---

## 2) Interacción asíncrona (consola no bloqueante)
- Descripción: uso de APIs no bloqueantes (ej.: `readline` + Promises, `async/await`) y flujo basado en eventos.
- Ventajas:
  - Enseña el event loop, Promises y control de concurrencia sin hilos.
  - Escalable para operaciones IO intensivas.
  - Se parece más a la programación de servidores reales.
- Desventajas:
  - Mayor curva de aprendizaje; manejo de errores y cierre de recursos más complejo.
  - Posibles fugas de listeners o manejo incorrecto de reentradas.
- Complejidad: moderada.
- Seguridad: similar a síncrono a menos que se añada red.
- Casos de uso: CLIs que hacen llamadas externas, demos de asincronía, servidores de bajo tráfico.
- Pedagogía: ideal para introducir `async/await`, testing asíncrono y patterns reactivos.

---

## 3) Frontend estático (lógica en el cliente)
- Descripción: HTML + JS/TS que se ejecuta en el navegador; el servidor sólo sirve archivos estáticos.
- Ventajas:
  - Feedback inmediato y UX visual.
  - Fácil despliegue (hosting estático).
  - Excelente para separar lógica de presentación y practicar DOM/events.
- Desventajas:
  - Lógica visible para el usuario: no almacenar secretos ni reglas sensibles.
  - No apto para persistencia segura ni operaciones que requieran recursos del servidor.
- Complejidad: baja → moderada según la UI.
- Seguridad: riesgos de XSS; validar entradas antes de enviarlas a un servidor.
- Rendimiento: rápido para lógica local; la carga inicial depende del bundle.
- Casos de uso: prototipos, demos educativas, calculadoras, widgets.
- Pedagogía: enseñar DOM, eventos, modularización y compilación TS→JS.

---

## 4) Frontend dinámico (cliente ↔ servidor)
- Descripción: cliente interactúa con un backend mediante HTTP (REST/GraphQL) o WebSockets; el servidor realiza la lógica, persistencia y autenticación.
- Ventajas:
  - Permite persistencia, control de acceso y lógica protegida.
  - Escalable y apropiado para aplicaciones reales multiusuario.
  - Soporta tiempo real y sincronización de estado.
- Desventajas:
  - Mayor complejidad: diseño de API, CORS, autenticación, despliegue.
  - Requiere infra y operaciones (hosting, TLS, escalado).
- Complejidad: alta (full‑stack).
- Seguridad: exige validación server‑side, control de acceso, protección CSRF/CORS, cifrado.
- Rendimiento: depende de latencia y diseño; posibilidad de caching y escalado.
- Casos de uso: aplicaciones web con datos persistentes, multiusuario y lógica confidencial.
- Pedagogía: enseñar arquitectura cliente‑servidor, autenticación, pruebas E2E y despliegue.

---

## Comparativa y criterios de elección
- Inicio / aprendizaje: consola síncrona → entender funciones puras.
- Introducción a la asincronía: consola asíncrona → `async/await`, Promises, event loop.
- Interactividad y UX local: frontend estático → DOM y eventos.
- Producción y persistencia: frontend dinámico → APIs, seguridad y despliegue.

Consideraciones prácticas:
- Mantener la lógica de negocio en módulos reutilizables en `src/` y consumirlos desde CLI y frontend.
- Validar siempre entradas en el cliente y, crucialmente, en el servidor.
- Elegir herramientas de build apropiadas: `tsc --watch` para desarrollo de frontend simple; `live-server`/Vite para recarga automática.

---

## Recomendaciones para el repo actual
- Conservar funciones puras (`suma`, `resta`, etc.) en `src/` y exportarlas.
- Frontend: compilar `src/frontend.ts` a `public/script.js` con `tsconfig.frontend.json`.
- Scripts útiles en `package.json`:
  - `build:frontend`: `tsc -p tsconfig.frontend.json`
  - `watch:frontend`: `tsc -p tsconfig.frontend.json --watch`
  - `serve:public`: `live-server public` (opcional)
- Testing:
  - Tests unitarios para la lógica (Jest / Vitest).
  - Tests de integración para endpoints y E2E para la UI (Playwright).

---

## Ejercicios pedagógicos sugeridos (secuencia)
1. Implementar y testear funciones puras.
2. Hacer CLI síncrono que consuma las funciones.
3. Reescribir CLI de forma asíncrona con `async/await`.
4. Crear frontend estático que use las funciones (compiladas o duplicadas).
5. Añadir backend REST que realice operaciones y conectar la UI con `fetch`.
6. Añadir autenticación básica y persistencia (archivo/DB).

---

## Conclusión
Cada modelo introduce conceptos distintos pero complementarios. Enseñar en progresión (síncrono → asíncrono → UI local → cliente‑servidor) facilita el aprendizaje incremental: se parte de lógica pura y se añaden gradualmente IO, asincronía, UX y finalmente seguridad y despliegue.
