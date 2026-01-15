"use strict";
function suma(a, b) { return a + b; }
function resta(a, b) { return a - b; }
function multiplica(a, b) { return a * b; }
function division(a, b) { return b === 0 ? 'No se puede dividir por cero' : a / b; }
var el = function (id) { return document.getElementById(id); };
function main() {
    var aInput = el('a');
    var bInput = el('b');
    var btn = el('calc');
    var out = el('out');
    if (!aInput || !bInput || !btn || !out)
        return;
    btn.addEventListener('click', function () {
        var a = Number(aInput.value);
        var b = Number(bInput.value);
        if (Number.isNaN(a) || Number.isNaN(b)) {
            out.textContent = 'Introduce números válidos.';
            return;
        }
        var lines = [];
        lines.push('Suma: ' + suma(a, b));
        lines.push('Resta: ' + resta(a, b));
        lines.push('Multiplicación: ' + multiplica(a, b));
        lines.push('División: ' + division(a, b));
        out.textContent = lines.join('\n');
    });
}
document.addEventListener('DOMContentLoaded', main);
