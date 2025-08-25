let operador = prompt("Ingrese su operador (Claro, Tigo, Movistar)").toLowerCase();
let tipoOperacion = prompt("¿Desea hacer una recarga o comprar un paquete?").toLowerCase();

let mensaje = "";
let monto = 0;
let paquete = "";
let precioPaquete = 0;

if (operador !== "claro" && operador !== "tigo" && operador !== "movistar") {
    mensaje = "Operador inválido. Solo se permiten: Claro, Tigo, Movistar.";
} else if (tipoOperacion === "recarga") {

    monto = parseFloat(prompt("Ingrese el monto de la recarga (mayor a $10.000):"));

    if (monto > 10000) {
        mensaje = `Recarga exitosa\nOperador: ${operador.toUpperCase()}\nTipo: Recarga\nMonto: $${monto.toFixed(2)}`;
    } else {
        mensaje = "Error: El monto debe ser mayor a $10.000.";
    }

} else if (tipoOperacion === "paquete") {

    if (operador === "movistar") {
        mensaje = "Paquetes suspendidos para Movistar. Intente con recarga.";
    } else {
        paquete = prompt("Ingrese el código del paquete:\nClaro: CV ($12.000), CA ($20.000)\nTigo: TA ($22.000), TB ($30.000)").toUpperCase();

        if (operador === "claro") {
            if (paquete === "CV") {
                precioPaquete = 12000;
            } else if (paquete === "CA") {
                precioPaquete = 20000;
            } else {
                mensaje = "Paquete inválido para Claro.";
            }
        } else if (operador === "tigo") {
            if (paquete === "TA") {
                precioPaquete = 22000;
            } else if (paquete === "TB") {
                precioPaquete = 30000;
            } else {
                mensaje = "Paquete inválido para Tigo.";
            }
        }

        if (precioPaquete > 0) {
            mensaje = `Compra de paquete exitosa\nOperador: ${operador.toUpperCase()}\nTipo: Paquete\nCódigo: ${paquete}\nPrecio: $${precioPaquete}`;
        }
    }

} else {
    mensaje = "Tipo de operación inválido. Debe ser 'recarga' o 'paquete'.";
}

// Mostrar resultado
alert(mensaje);
