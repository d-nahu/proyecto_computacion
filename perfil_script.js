function verificarEdad() {
 const edad = Number(document.getElementById("edad").value);
 const mensaje = document.getElementById("resultado");

 
 if (!edad || edad <= 0) {
  mensaje.textContent = "Por favor, matate";
}
 
 else if (edad >= 18) {
   mensaje.textContent = "Sos mayor, le gustas a agus";
}
   
 else {
   mensaje.textContent = "Sos menor";
}
}

function suerte(){

    let numero=Math.floor(Math.random()*7);
    let mensaje= "Salió un " + "" + numero;

    if (numero===6){
        mensaje+=" APROBÉ";

    }
    else{
        mensaje += " .Mal ahí";
    }
document.getElementById("texto").innerText=mensaje;
}