// Parte A, predicciones

localStorage.setItem("puntos", 50);
console.log(localStorage.getItem("puntos")); //50 string
console.log(typeof localStorage.getItem("puntos")); // string
console.log(localStorage.getItem("puntos") + 10); //5010
console.log(localStorage.getItem("vidas")); //null

localStorage.setItem("jugador", {nombre: "Ana"});
console.log(localStorage.getItem("jugador")); //object object

const texto = JSON.stringify({nombre: "Ana", nivel: 3});
console.log(texto); //{"nombre":"Ana","nivel":3} <-- texto
console.log(typeof texto); //string
console.log(JSON.parse(texto).nivel + 1); //4 <-- number

// Parte B: Contador de visitas
// Primero vamos a hacer la conexion entre el boton de reiniciar (btn-reiniciar) y el espacio donde vamos a mostrar el contador
// Creamos una funcion mostrarVisitas(numero) para no repetir el texto: si el numero es igual a 1 entonces dira vez y sino entonces solo veces ya que 0 se utiliza con veces tambien
// Segundo vamos a crear una caja que va a guardar el valor en formato number que se encuentra en el localstorage y vamos a poner dos opciones: si el valor del localstorage es falsy entonces toma el de la derecha o es 0
// Luego de eso le incrementamos 1 a la variable creada
// Guardamos el valor nuevo en el localstorage
// Mostramos el mensaje de la cantidad de visitas llamando a mostrarVisitas(visitas)
// Luego creamos un evento en el boton reiniciar que al hacer click remueve el item visitas del local storage y reinicia el contador llamando a mostrarVisitas(0)

// Explicando que significa falsy: bueno, falsy o truthy es una forma rapida que usa JS para decir si algo se comporta como true o false cuando esta en un if o un ||.
// En el caso de falsy, los valores que se comportan asi son: false, 0, -0, 0n, "" (texto vacio), null, NaN y undefined.

// Sobre || fuera de un if: no hace falta un if para que funcione; en este ejercicio
// hace lo mismo que ya ves aqui: revisa si lo de la izquierda es truthy o falsy.
// Si es falsy se queda con el valor de la derecha (0) en vez de devolver solo true/false;
// y si lo de la izquierda es truthy, se queda con ese valor de la izquierda y no mira la derecha.
// Ejemplo: 5 || 0 da 5 porque 5 es truthy.

// Experimento en consola:
// Number(null) -> 0. Para la primera visita no hacia falta el || 0, porque ya arranca en 0.
// Number("hola") -> NaN (falsy). Si alguien mete basura en "visitas" desde DevTools,
// sin || 0 el contador se queda en NaN; con || 0 rescata el valor y vuelve a 0 antes de sumar.

const btnReiniciar = document.getElementById("btn-reiniciar");
const mensajeContador = document.getElementById("mensaje");

function mostrarVisitas (numero){
    let palabra = " veces";

    if(numero === 1){
        palabra = " vez";
    }
    
    mensajeContador.textContent = "Has visitado esta pagina " + numero + palabra;
}

let visitas = Number(localStorage.getItem("visitas")) || 0;

visitas++;

localStorage.setItem("visitas", visitas);
mostrarVisitas(visitas);

btnReiniciar.addEventListener("click", ()=> {
    localStorage.removeItem("visitas");
    mostrarVisitas(0);
});