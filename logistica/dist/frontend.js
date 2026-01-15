"use strict";
/*
FRONTEND ESTÁTICO
==================
Objetivo: programa TypeScript que corre en el navegador; pide dos números vía inputs HTML y muestra resultados en la página.

Usa:  (index.html + script.js) en la carpeta public que es utilizada por el servidor de node.js que se lanza con "npx http-server public".

Acceso: http://127.0.0.1:8080

Cómo funciona: interfaz gráfica en el navegador con dos campos <input> y un botón; lógica en JavaScript (compilada desde frontend.ts) que toma valores del DOM, ejecuta operaciones y muestra resultados en pantalla.

Comportamiento: interacción inmediata y visual; no depende de la consola ni de Node al ejecutarse en el navegador.

Errores y validación: validación en el cliente (Number.isNaN), feedback inmediato; UX superior (placeholders, mensajes).

Ventajas: accesible para usuarios no técnicos, ideal para demos y práctica visual; enseña DOM y eventos además de TypeScript->JS (si se compila TS).

Inconvenientes: requiere navegador y/o servidor estático para compartir; añade conceptos extra (DOM, bundling/compilación si se usa TS), y solo muestra ejecución cliente (no enseña Node).
*/
function suma(a, b) { return a + b; }
function resta(a, b) { return a - b; }
function multiplica(a, b) { return a * b; }
function division(a, b) { return b === 0 ? 'No se puede dividir por cero' : a / b; }
const el = (id) => document.getElementById(id);
function main() {
    const aInput = el('a');
    const bInput = el('b');
    const btn = el('calc');
    const out = el('out');
    if (!aInput || !bInput || !btn || !out)
        return;
    btn.addEventListener('click', () => {
        const a = Number(aInput.value);
        const b = Number(bInput.value);
        if (Number.isNaN(a) || Number.isNaN(b)) {
            out.textContent = 'Introduce números válidos.';
            return;
        }
        const lines = [];
        lines.push('Suma: ' + suma(a, b));
        lines.push('Resta: ' + resta(a, b));
        lines.push('Multiplicación: ' + multiplica(a, b));
        lines.push('División: ' + division(a, b));
        out.textContent = lines.join('\n');
    });
}
document.addEventListener('DOMContentLoaded', main);
