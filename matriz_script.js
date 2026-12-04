
function Reemplazo(rt1,rt2){

  document.getElementById(rt2).innerText=rt1
}
let filas = 6;
let columnas = 7;
let matriz = [];

for (let i = 0; i < filas; i++) {
  matriz[i] = [];
  for (let j = 0; j < columnas; j++) {
  matriz[i][j] = Math.floor(Math.random()*10);
  }
}

let matrizTexto = matriz.map(fila => JSON.stringify(fila)).join('\n');

document.getElementById("resultado").innerText = matrizTexto;