let entrada = prompt("Ingrese un numero para calcular su factorial:");
let numero = Number(entrada);

if (isNaN(numero) || numero < 0 || !Number.isInteger(numero)) {
    document.getElementById("resultado").innerText = "Error: Debe ingresar un numero entero positivo.";
    document.getElementById("resultado").className = "alert alert-danger";
    console.log("Error: Debe ingresar un numero entero positivo.");
} else {
    let factorial = 1;
    let procedimiento = "";

    for (let i = 1; i <= numero; i++) {
        factorial *= i;
        if (i > 1) {
            procedimiento += " x ";
        }
        procedimiento += i;
    }

    let mensaje = numero + "! = " + procedimiento + " = " + factorial;
    document.getElementById("resultado").innerText = mensaje;
    document.getElementById("resultado").className = "alert alert-success";
    console.log(mensaje);
}
