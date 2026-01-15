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

interface PatientProfile {
  id: number;
  name: string;
  age?: number;
  allergies?: string;
}

function main(): void {
  let ID: number = 0;

  while (ID === 0) {
    ID = parseInt(prompt('ID: '));
  }

  let nombre: string = '';

  while (nombre === '') {
    nombre = prompt('Nombre: ');
  }

  const edadInput = prompt('Edad: ');
  let edad: number | undefined;

  if (edadInput !== '') {
    edad = Number(edadInput);
  } else {
    edad = undefined;
  }

  const alergiasInput = prompt('Alergias: ');
  let alergias: string | undefined;

  if (alergiasInput !== '') {
    alergias = alergiasInput;
  } else {
    alergias = undefined;
  }

  const newPatient: PatientProfile = {
    id: ID,
    name: nombre,
    age: edad,
    allergies: alergias,
  };

  console.log();

  console.log(`Nombre: ${newPatient.name}`);
  console.log(`Edad: ${newPatient.age ?? "Edad desconocida"}`);
  console.log(`Alergias: ${newPatient.allergies ?? "Sin alergias conocidas"}`);
}

main();
