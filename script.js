// Convertir metros a kilómetros
function convertirMetros() {
let metros = document.getElementById("metros").value;
let km = metros / 1000;
document.getElementById("resultadoMetros").innerText = metros + " m = " + km + " km";
}

// Convertir Celsius a Fahrenheit
function convertirCelsius() {
let c = document.getElementById("celsius").value;
let f = (c * 9/5) + 32;
document.getElementById("resultadoCelsius").innerText = c + " °C = " + f + " °F";
}
