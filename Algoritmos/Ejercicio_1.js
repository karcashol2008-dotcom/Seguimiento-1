let horasLP = parseInt(prompt("ingrese las horas de LP"));
let horasLG = parseInt(prompt("ingrese las horas de LG"));
let totalHoras = horasLP + horasLG;
let valorLP = 3000;
let valorLG = 4000;
let totalResultado = 0;

if (totalHoras > 10) {
    totalResultado = ((horasLP * valorLP) + (horasLG * valorLG))*0.97;// 3% descuento
}else{
    totalResultado = (horasLP + valorLP) + (horasLG + valorLG);// sin descuento
}
console.log("Total a pagar: $" + totalResultado);