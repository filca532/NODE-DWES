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
const fs = __importStar(require("fs"));
function prompt(question) {
    fs.writeSync(1, question);
    const buf = Buffer.alloc(1024);
    const bytes = fs.readSync(0, buf, 0, 1024, null);
    return buf.toString('utf8', 0, bytes).trim();
}
// 1. Definición de Enum
var ElementType;
(function (ElementType) {
    ElementType["WATER"] = "Agua";
    ElementType["EARTH"] = "Tierra";
    ElementType["FIRE"] = "Fuego";
    ElementType["AIR"] = "Aire";
})(ElementType || (ElementType = {}));
// 3. Array de tuplas
const experiments = [];
function main() {
    console.log("--- LABORATORIO QUÍMICO ---");
    const countStr = prompt("¿Cuántos experimentos vas a registrar? ");
    const count = parseInt(countStr) || 0;
    for (let i = 0; i < count; i++) {
        console.log(`\nRegistrando experimento #${i + 1}:`);
        // Lectura y conversión simple al Enum
        // En una app real, validaríamos que el input sea correcto
        const typeInput = prompt("Tipo (Agua/Tierra/Fuego/Aire): ");
        let type = ElementType.WATER; // Valor por defecto
        if (typeInput.toLowerCase() === "tierra")
            type = ElementType.EARTH;
        else if (typeInput.toLowerCase() === "fuego")
            type = ElementType.FIRE;
        else if (typeInput.toLowerCase() === "aire")
            type = ElementType.AIR;
        const amount = parseFloat(prompt("Cantidad (g): "));
        const stableInput = prompt("¿Es estable? (si/no): ");
        const isStable = stableInput.toLowerCase() === 'si';
        // Guardamos la tupla
        const record = [type, amount, isStable];
        experiments.push(record);
    }
    console.log("\n--- INFORME FINAL ---");
    experiments.forEach((exp, index) => {
        // Desestructuración de tupla para leer fácil
        const [elem, qty, stable] = exp;
        console.log(`Exp ${index + 1}: ${elem} | ${qty}g | Estado: ${stable ? 'Estable' : 'Inestable'}`);
    });
}
main();
