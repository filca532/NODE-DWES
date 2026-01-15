"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
/*
LECTURA SÍNCRONA - Flujo lineal
===================================
Objetivo: crear una calculadora simple que lea dos números desde stdin y muestre suma, resta, multiplicación y división.

Cómo funciona: escribe la pregunta en stdout con fs.writeSync, lee bytes directamente de stdin con fs.readSync a un buffer y los procesa inmediatamente; todo en estilo procedural síncrono.

Comportamiento: bloquea el hilo de Node durante la lectura; código secuencial simple (parecido a C/Python sincrónico).

Errores y validación: validación igual de simple; dividir por cero y NaN se gestionan localmente.

Ventajas: extremadamente sencillo de entender para principiantes; el flujo es lineal (leer → convertir → operar → mostrar).

Inconvenientes: bloqueo del proceso (malo para servidores o tareas concurrentes); manejo limitado de entradas complejas; uso de fs.readSync en stdin es menos idiomático y puede comportarse distinto en Windows/terminales.

*/
const fs = __importStar(require("fs"));
// `prompt` escribe una pregunta en stdout y lee la respuesta desde stdin
// utilizando operaciones de bajo nivel de `fs`.
// - `fs.writeSync(1, question)`: escribe el texto en el file descriptor 1 (stdout).
// - Se crea un `Buffer` de 1024 bytes para recibir la entrada del usuario.
// - `fs.readSync(0, buf, 0, 1024, null)`: lee desde el file descriptor 0 (stdin)
//   y rellena el buffer; devuelve la cantidad de bytes leídos.
// - Finalmente se convierte la porción leída del buffer a string UTF-8,
//   se eliminan espacios alrededor con `trim()` y se devuelve la respuesta.
function prompt(question) {
    fs.writeSync(1, question);
    const buf = Buffer.alloc(1024);
    const bytes = fs.readSync(0, buf, 0, 1024, null);
    return buf.toString('utf8', 0, bytes).trim();
}
function suma(a, b) { return a + b; }
function resta(a, b) { return a - b; }
function multiplica(a, b) { return a * b; }
function main() {
    const aStr = prompt('Primer número: ');
    const bStr = prompt('Segundo número: ');
    const a = Number(aStr);
    const b = Number(bStr);
    if (Number.isNaN(a) || Number.isNaN(b)) {
        console.log('Entrada no válida. Introduce números.');
        return;
    }
    console.log('Suma: ' + suma(a, b));
    console.log('Resta: ' + resta(a, b));
    console.log('Multiplicación: ' + multiplica(a, b));
    if (b === 0)
        console.log('División: no se puede dividir por cero');
    else
        console.log('División: ' + (a / b));
}
main();
