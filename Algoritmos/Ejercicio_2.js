let revista = prompt ("A que revista desea suscribirse?(Dinero, National Geographic, American Journal)");
let tiempo = prompt ("¿Por cuanto tiempo? (3 mese, 6 meses, 1 año)")
let operador = prompt("¿Cual es su operador?")

let precio = 0;

if (revista === "dinero") {
    if (tiempo === "3 meses") {
        precio = 6;
    } else if (tiempo === "6 meses") {
        precio = 11;
    } else if (tiempo === "1 año") {
        precio = 20;
    }
} else if (revista === "national geographic") {
    if (tiempo === "3 meses") {
        precio = 10;
    } else if (tiempo === "6 meses") {
        precio = 13;
    } else if (tiempo === "1 año") {
        precio = 22;
    }
} else if (revista === "american journal") {
    if (tiempo === "3 meses") {
        precio = 12;
    } else if (tiempo === "6 meses") {
        precio = 18;
    } else if (tiempo === "1 año") {
        precio = 30;
    }
}
if (operador === "claro") {
    precio = precio * 0.95; // 5% de descuento
}
if (precio > 0) {
    alert("El total a pagar por la suscripción es: $" + precio.toFixed(2));
} else {
    alert("Datos ingresados no válidos. Por favor, verifica el nombre de la revista y el tiempo de suscripción.");
}