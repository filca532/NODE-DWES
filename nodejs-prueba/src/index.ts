// Firmas (Overloads) - Lo que ve el usuario/editor
function makeDate(timestamp: number): Date;
function makeDate(m: number, d: number, y: number): Date;

// Implementación (Debe ser compatible con todas las firmas)
function makeDate(mOrTimestamp: number, d?: number, y?: number): Date {
  if (d !== undefined && y !== undefined) {
    return new Date(y, mOrTimestamp - 1, d);
  } else {
    return new Date(mOrTimestamp);
  }
}

const d1 = makeDate(12345678);        // OK
const d2 = makeDate(5, 5, 2025);      // OK
// const d3 = makeDate(5, 5);         // Error: No coincide con ninguna firma

console.log(d1);
console.log(d2);
