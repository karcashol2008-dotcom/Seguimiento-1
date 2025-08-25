let estado = prompt ("¿El semaforo esta encendid (si/no)")

if (estado === "no") {
    alert("semaforo apagado");
}
else if (estado === "si" || estado === "si") {
    let color = prompt("¿Cuale es el color del semaforo?(verde, amarillo o rojo)")
  
    if (color === "verde") {
        alert("puede avanzar");
    } else if (color === "amarillo") {
        alert("Precaución");
    } else if (color === "rojo") {
        alert("Detengase");
        }
    }
else {
    alert("Entrada ivalida para el estaod del semaforo.") }