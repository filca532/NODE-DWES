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
import * as fs from 'fs';
import iconv from 'iconv-lite';
// import { promiseHooks } from 'v8';

// `prompt` escribe una pregunta en stdout y lee la respuesta desde stdin
// utilizando operaciones de bajo nivel de `fs`.
// - `fs.writeSync(1, question)`: escribe el texto en el file descriptor 1 (stdout).
// - Se crea un `Buffer` de 1024 bytes para recibir la entrada del usuario.
// - `fs.readSync(0, buf, 0, 1024, null)`: lee desde el file descriptor 0 (stdin)
//   y rellena el buffer; devuelve la cantidad de bytes leídos.
// - Finalmente se convierte la porción leída del buffer a string UTF-8,
//   se eliminan espacios alrededor con `trim()` y se devuelve la respuesta.
function prompt(question: string): string {
  fs.writeSync(1, iconv.encode(question, 'cp850'));
  const buf = Buffer.alloc(1024);
  const bytes = fs.readSync(0, buf, 0, 1024, null);
  return buf.toString('utf8', 0, bytes).trim();
}

interface Device {
    name: string;
    turnOn(): void;
    turnOff(): void;
}

abstract class Appliance implements Device {
    protected isOn: boolean;

    constructor(public name: string) {
        this.isOn = false;
    }

    turnOn(): void {
        this.isOn = true;
        console.log(`${this.name} está encendido.`);
    }

    turnOff(): void {
        this.isOn = false;
        console.log(`${this.name} está apagado.`);
    }
}

class Television extends Appliance {
    private volume: number;

    constructor(name: string) {
        super(name);
        this.volume = 0;
    }

    turnOn(): void {
        this.isOn = true;
        console.log(`${this.name} encendida.`);
    }

    volumeUp(): void {
        if (this.isOn) {
            this.volume++;
            console.log(`Volumen subido. Nivel actual: ${this.volume}`);
        } else {
            console.log("Error: La TV está apagada. No se puede subir el volumen.");
        }
    }
}

function main() {
    console.log("--- Configuración INICIAL ---");
    const tvName = prompt("Introduce el nombre para su nueva Televisión:");
    
    const myTv = new Television(tvName);
    console.log(`TV '${myTv.name}' creada exitosamente.`);

    while (true) {
        console.log("\n--- MENÚ TV ---");
        console.log("1. Encender");
        console.log("2. Apagar");
        console.log("3. Subir Volumen");
        console.log("4. Salir");

        const option = prompt("Selecciona una opción:");

        if (option === "4") {
            console.log("Apagando sistema... ¡Hasta luego!");
            break;
        }

        switch (option) {
            case "1":
                myTv.turnOn();
                break;
            case "2":
                myTv.turnOff();
                break;
            case "3":
                myTv.volumeUp();
                break;
            default:
                console.log("Opción no válida. Inténtalo de nuevo.");
        }
    }
}

main();
