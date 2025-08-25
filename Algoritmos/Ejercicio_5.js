let cedula = prompt ("Ingrese su numero de cedula:");
let motoCompra = parseFloat(prompt("Ingrese el monto de su compra:"));

let saldoPuntod = 100;
let puntosGanados = 0;
let descuentoPendiente = 0;

if (motocompra < 100000) {
    puntosGanados = 100;
} else if (motoCompra <= 500000) {
    puntosGanados = 250;
} else {
    puntosGanados = 400;
}
saldoPuntos += puntosGanados

console.log("Cédula: " + cedula);
console.log("Monto de compra: $" + motoCompra);
console.log("Puntos otorgados: " + puntosGanados);
console.log("Nuevo saldo de puntos: " + saldoPuntos);

if (saldoPuntos >= 500) {
    descuentoPendiente = motoCompra * 0.20;
    console.log ("Felicidades tienes un descuento pendiente de $" + descuentoPendiente.toFixed(2) + "para tu proxima compra (20%).");
} else {
    let puntosFaltantes = 500 - saldoPuntos;
    console.log("Sigue acumulando. Te faltan " + puntosFaltantes + "puntos para llegar a 500.");
}