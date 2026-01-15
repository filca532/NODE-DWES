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
    //fs.writeSync(1, question);
    fs.writeSync(1, Buffer.from(question, 'utf8'));
    const buf = Buffer.alloc(1024);
    const bytes = fs.readSync(0, buf, 0, 1024, null);
    return buf.toString('utf8', 0, bytes).trim();
}
function main() {
    console.log("--- ADMISIÓN PACIENTES ---");
    const id = parseInt(prompt("ID Paciente: "));
    const name = prompt("Nombre completo: ");
    // Lógica para manejar vacíos como undefined
    const ageInput = prompt("Edad (Enter para omitir): ");
    const age = ageInput === "" ? undefined : parseInt(ageInput);
    const allergiesInput = prompt("Alergias (Enter para omitir): ");
    const allergies = allergiesInput === "" ? undefined : allergiesInput;
    const patient = {
        id,
        name,
        age,
        allergies
    };
    console.log("\n--- FICHA GENERADA ---");
    console.log(`Paciente: ${patient.name} (ID: ${patient.id})`);
    // Uso de Nullish Coalescing
    console.log(`Edad: ${patient.age ?? "Desconocida"}`);
    console.log(`Alergias: ${patient.allergies ?? "Ninguna conocida"}`);
}
main();
