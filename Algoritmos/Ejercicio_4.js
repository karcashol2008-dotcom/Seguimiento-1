let codigo = prompt("Ingrese su código de acceso").toUpperCase();

let formatoValido = /^[A-Z]\d{5}$/;
let zona = "";

if (formatoValido.test(codigo)) {
    let letra = codigo[0];

    if (letra === "O") {
        zona = "Oriental";
    } else if (letra === "T") {
        zona = "Occidental";
    } else if (letra === "S") {
        zona = "Sur";
    } else if (letra === "N") {
        zona = "Norte";
    } else {
        zona = null;
    }

    if (zona) {
        alert("Bienvenido. Diríjase a la zona " + zona + ".");
    } else {
        alert("Código inválido. Por favor verifique e intente nuevamente.");
    }
} else {
    alert("Codigo invalido. Por favor verifique e intente nuevamente.");
}