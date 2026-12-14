const edad = document.getElementById("edad");
const salida = document.getElementById("salida");
const nada = document.getElementById("Edad");

console.log(edad.value); // trae "20" (lo que está escrito en la caja)
console.log(typeof edad.value); // sigue siendo tipo string, porque todo lo que viene de un input es texto
console.log(edad.value + 5); // trae "205" tipo texto (como "20" es string, pega el 5 al lado en vez de sumarlo)
console.log(Number(edad.value) + 5); // este trae 25 tipo número (al convertir "20" a número primero, sí hace la suma real)
console.log(salida.textContent); // trae "Hola"
console.log(nada); // no trae nada "null" (porque el id "Edad" con mayúscula no existe en el HTML)
salida.textContent = "Adiós"; // Cambia el mensaje de despedida, de Hola a Adiós

/*  
  --- RESPUESTA PARTE A (Con "20" escrito en la caja) ---
  - Línea 5 (edad.value): "20"
  - Línea 6 (typeof edad.value): "string"
  - Línea 7 (edad.value + 5): "205" (como es texto, concatena "20" y "5" en vez de sumarlos)
  - Línea 8 (Number(edad.value) + 5): 25 (al convertirlo a número primero, sí hace la suma)

   --- RESPUESTA PREGUNTA EXTRA ---
  La caja estaba vacía porque el script se ejecuta automáticamente apenas carga la página,
  antes de que el usuario pueda escribir nada. Como no hay un addEventListener esperando
  un evento (como 'input' o 'submit'), el código lee el campo en el instante en que se abre
  el HTML. Los eventos sirven precisamente para esperar a que el usuario actúe antes de leer el valor.  
*/

  
/*
Paso 1: Iniciar la cuenta en cero.
Paso 2: Conectar el programa con los elementos de la pantalla (el número y los tres botones).
Paso 3: Preparar la tarea "Actualizar Pantalla":
  - Mostrar el valor actual de la cuenta en el número de la pantalla.
  - Si la cuenta está entre 10 y 19, aplicar el primer color especial.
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

    if (contador >= 10 && contador <= 19){
        numero.classList.remove("mnr");
        numero.classList.add("myr");
    }else if(contador >= 20){
        numero.classList.remove("myr");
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