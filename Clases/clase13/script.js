const edad = document.getElementById("edad");
const salida = document.getElementById("salida");
const nada = document.getElementById("Edad");

console.log(edad.value); //no trae nada viene en blanco
console.log(typeof edad.value); //es tipo string como me explicaste
console.log(edad.value + 5); //trae 5 pero tipo texto
console.log(Number(edad.value) + 5); //este trae 5 pero tipo numero
console.log(salida.textContent); //trae "Hola"
console.log(nada); //no trae nada "null"
salida.textContent = "Adiós"; //Cambia el mensaje de despedida, de Hola a Adios

/*
Paso 1: Iniciar la cuenta en cero.
Paso 2: Conectar el programa con los elementos de la pantalla (el número y los tres botones).
Paso 3: Preparar la tarea "Actualizar Pantalla":
  - Mostrar el valor actual de la cuenta en el número de la pantalla.
  - Si la cuenta está entre 10 y 18, aplicar el primer color especial.
  - Si la cuenta llega a 20 o más, aplicar el segundo color especial.
  - En cualquier otro caso, quitar los colores especiales y volver al color normal.
Paso 4: Configurar el botón de sumar:
  - Al pulsarlo, aumentar la cuenta en 1 y ejecutar la tarea "Actualizar Pantalla".
Paso 5: Configurar el botón de restar:
  - Al pulsarlo, comprobar si la cuenta es mayor a cero.
  - Si es mayor a cero, disminuir la cuenta en 1 y ejecutar la tarea "Actualizar Pantalla".
  - Si ya está en cero, mostrar un mensaje avisando que no se puede retroceder más.
Paso 6: Configurar el botón de reiniciar:
  - Al pulsarlo, devolver la cuenta a cero y ejecutar la tarea "Actualizar Pantalla".
*/

let contador = 0;

const numero = document.getElementById("numero");
const restar = document.getElementById("btn-restar");
const sumar = document.getElementById("btn-sumar");
const reiniciar = document.getElementById("btn-reiniciar");

function actualizarPantalla(){
    numero.textContent = contador;

    if (contador >= 10 && contador < 19){
        numero.classList.add("myr");
    }else if(contador >= 20){
        numero.classList.add("mnr");
    }else {
        numero.classList.remove("myr","mnr");
    }
}

sumar.addEventListener("click", function(){
    contador++;
    actualizarPantalla();
});

restar.addEventListener("click", function(){
    if(contador > 0){
        contador--;
        actualizarPantalla();
    }else {
        numero.textContent = "No se puede retroceder mas atras que 0";
    }
});

reiniciar.addEventListener("click", function(){
    contador = 0;
    actualizarPantalla();
});