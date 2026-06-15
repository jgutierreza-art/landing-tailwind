const inputNum1 = document.getElementById('inputNum1');
const inputNum2 = document.getElementById('inputNum2');
const boton = document.getElementById('idBoton');
const resultado = document.getElementById('idResultado');

boton.addEventListener('click', () => {
    let num1 = parseInt(inputNum1.value);
    let num2 = parseInt(inputNum2.value);
    let suma = num1 + num2;
    resultado.innerText = "El suma es: " + suma;
});
