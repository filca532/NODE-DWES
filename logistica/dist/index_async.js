"use strict";
/*
LECTURA ASÍNCRONA - No bloqueante
===================================
Cómo funciona: crea una interfaz readline sobre stdin/stdout; pregunta al usuario con rl.question envuelta en una Promise y espera con await. Calcula resultados en funciones separadas y los muestra por consola.

Comportamiento: no bloquea el event loop mientras espera input; usa programación asíncrona clara y moderna (async/await).

Errores y validación: validación explícita de NaN; manejo sencillo de errores (puedes atrapar con try/catch).

Ventajas: código idiomático para Node.js actual, fácil de extender (ej. leer múltiples valores, llamadas a APIs sin bloquear), seguro con concurrencia.

Inconvenientes: más conceptos para principiantes (promesas, async/await, callbacks); requiere entender ciclo de eventos.
*/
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
const readline = __importStar(require("readline"));
function pregunta(rl, texto) {
    return new Promise(resolve => rl.question(texto, answer => resolve(answer)));
}
function suma(a, b) { return a + b; }
function resta(a, b) { return a - b; }
function multiplica(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0)
        throw new Error('No se puede dividir por cero');
    return a / b;
}
async function main() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    try {
        const aStr = await pregunta(rl, 'Introduce el primer número: ');
        const bStr = await pregunta(rl, 'Introduce el segundo número: ');
        const a = Number(aStr.trim());
        const b = Number(bStr.trim());
        if (Number.isNaN(a) || Number.isNaN(b)) {
            console.log('Entrada no válida. Asegúrate de introducir números.');
            return;
        }
        console.log(`Suma: ${suma(a, b)}`);
        console.log(`Resta: ${resta(a, b)}`);
        console.log(`Multiplicación: ${multiplica(a, b)}`);
        if (b === 0) {
            console.log('División: no se puede dividir por cero');
        }
        else {
            console.log(`División: ${divide(a, b)}`);
        }
    }
    finally {
        rl.close();
    }
}
main();
