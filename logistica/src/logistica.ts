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

function main(): void {
  let peso: number = parseInt(prompt('Introduce el peso: '));
  let distancia: number = parseInt(prompt('Introduce la distancia: '));

  let extra: string;

  let extras: string[] = [];

  do {
    extra = prompt('Introduce los extras (Enter para salir): ').toLowerCase();

    if (extra != '') {
      extras.push(extra);
    }
  } while (extra != '');

  let cargoExtras: number[] = [];

  for (let i = 0; i < extras.length; i++) {
    const cargo = parseInt(prompt(`Introduce el cargo de ${extras[i]}: `));

    cargoExtras.push(cargo);
  }

  console.log(
    calculateShippingCost(peso, distancia, cargoExtras).toFixed(2) + ' €'
  );
}

function calculateShippingCost(
  peso: number,
  distancia: number,
  cargoExtras: number[]
): number {
  let shipping: number = 0;

  shipping = peso * distancia * 0.1;

  for (let i = 0; i < cargoExtras.length; i++) {
    shipping += cargoExtras[i];
  }

  return shipping;
}

main();
