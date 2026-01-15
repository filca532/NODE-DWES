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
  enum ElementType {
    WATER = 'water',
    EARTH = 'earth',
    FIRE = 'fire',
    AIR = 'air',
  }

  let ExperimentRecord: [ElementType, number, boolean];

  const experimentos: [ElementType, number, boolean][] = [];

  const numeroExp = parseInt(prompt('Numero de experimentos: '));

  for (let i = 0; i < numeroExp; i++) {
    const elementoUsuario = prompt('Indique el elemento: ').toUpperCase();

    let elemento: ElementType;

    switch (elementoUsuario) {
      case 'FIRE':
        elemento = ElementType.FIRE;
        break;
      case 'AIR':
        elemento = ElementType.AIR;
        break;
      case 'EARTH':
        elemento = ElementType.EARTH;
        break;
      case 'WATER':
        elemento = ElementType.WATER;
        break;
      default:
        elemento = ElementType.WATER;
        break;
    }

    const cantidad = parseFloat(prompt('Indique la cantidad: '));
    const estabilidadUsuario = prompt(
      'Indique si es estable (Si o No): '
    ).toUpperCase();

    let isEstable = false;

    if (estabilidadUsuario === 'SI') {
      isEstable = true;
    }

    ExperimentRecord = [elemento, cantidad, isEstable];

    experimentos.push(ExperimentRecord);
  }

  let contador = 1;

  experimentos.forEach((experimento) => {
    console.log(
      `Experimento ${contador}: ${experimento[0]} - ${experimento[1]}g - ${experimento[2] ? 'Estable' : 'Inestable'}`
    );

    contador++;
  });
}

main();
