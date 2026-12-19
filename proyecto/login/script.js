/* 1. Guardar el correo y la contraseña correctas en su caja.
   2. Crear la funcion que tome como parametro el correo y la contraseña y que valide los siguientes puntos:
      - Que la contraseña sea de 8 o mas de 8 caracteres.
      - Que el correo no sea diferente del que esta guardado.
      - Que la contraseña no sea diferente de la que esta guardada.
      - Que salga el mensaje de bienvenida si todo esta bien.
    3. Crear las cajas donde se van a guardar los datos de las etiquetas html (la conexion entre en form y js).
    4. Crear una funcion al formulario de escucha que al hacer submit o enter este ejecute una funcion.
    5. crear la funcion que ejecutara al hacer submit que evite que la pagina recargue, valide el correo y la contraseña ingresada.
       y que muestre el mensaje de resultado dependiendo de lo que salga.
*/

/*
  --- INVESTIGACIÓN SOBRE NOVALIDATE ---
  ¿Qué hace?
  El atributo "novalidate" se coloca en la etiqueta <form> (<form id="formLogin" novalidate>)
  para desactivar las validaciones nativas del navegador (las burbujas de advertencia automáticas
  que salen cuando un campo tiene "required", "type='email'" o "minlength"). Con esto logramos
  que sea nuestro JavaScript quien controle siempre los mensajes de error en #mensaje.

  ¿Por qué funcionaron mis 4 casos sin usarlo?
  En mi HTML sí tengo "required" en ambos campos y "type='email'" en el correo, pero mis 4 casos
  de prueba funcionaron porque en todos ellos escribí datos que cumplían el formato básico del
  navegador (ambos campos llenos y un correo con "@"). Además, como no puse "minlength='8'" en el
  input de contraseña, el navegador dejó pasar las contraseñas cortas directo a mi función validarLogin().
  Si hubiera enviado un campo vacío o un correo sin "@", el navegador sí me habría bloqueado sin novalidate.
*/

/*
  --- ¿POR QUÉ NO DIO ERROR CUANDO LA VARIABLE ESTABA MÁS ABAJO? ---
  Cuando el navegador carga la página y lee el archivo JavaScript de arriba hacia abajo,
  el método addEventListener("focus", () => { ... }) NO ejecuta el código que tiene adentro
  en ese instante; únicamente deja "registrada" o guardada la función para el futuro.

  El navegador sigue leyendo el resto del archivo en milisegundos y crea la constante
  "contadorDeCaracter". Mucho después, cuando el usuario finalmente hace clic en el campo
  de contraseña y se dispara el evento "focus", la variable ya fue creada y existe en memoria,
  por lo que no ocurre ningún error. (Distinto sería llamarla suelta fuera de un evento,
  donde sí fallaría al instante por intentar usarla antes de declararla).
*/

/*
  --- ¿QUÉ ES () => { } Y EN QUÉ SE PARECE A function() { }? ---
  () => { } es una "función flecha" (arrow function), que es una forma más corta y moderna
  de escribir la clásica function() { } en JavaScript.

  Se parecen en que hacen exactamente lo mismo en estos eventos: ambas crean un bloque de código
  anónimo (sin nombre) que se guarda dentro del addEventListener para ejecutarse cuando el usuario
  interactúa con la página. La única diferencia aquí es la escritura: se omite la palabra "function"
  y se coloca una flecha (=>) entre los paréntesis de los parámetros y las llaves del código.
*/

// Parte C: tu login con varios usuarios
// Creamos cajas que van a funcionar como base de datos, correo, contraseña, nombre y demas.

const correos = ["lpdaniel@gmail.com", "maria@gmail.com", "pedro@gmail.com"];
const contrasenas = ["ikoon2026", "maria12345", "pedro2026"];
const nombres = ["Julio", "María", "Pedro"];
const prefijoExito = "¡Bienvenido, ";
const minimo = 8;

// Utilizamos la función validar login pero mejorada para que pueda buscar entre los distintios correos y contraseñas
// En este caso la funcion validara primero si la cantidad de caracteres que recibe el parametro contraseña es menor al colocado en la caja minimo
// Si es menor entonces retorna un mensaje indicando que aun le faltan caracteres
// luego creamos una estructura de control "for" que va a funcionar para recorrer toda nuestra base de correos y validar si el correo que el usuario ingresa existe
// Si esta incorrecto entonces mostrara un mensaje indicando la situacion
// Si esta correcto entonces pasamos a validar si la contraseña colocada coincide con la que tenemos en nuestra base de datos, esta sera validada en la misma secuencia que el correo
// Si esta incorrecto entonces mostrara un mensaje indicando la situacion
// Si esta correcto entonces mostrara el mensaje de bienvenida guardado en la caja y el nombre del usuario que esta ingresando

function validarLogin(correo,contrasena){
    if(contrasena.length < minimo){
        return "La contraseña debe de contener 8 o mas caracteres";
    }
    
    for(let i = 0; i < correos.length; i++){
        if(correo === correos[i]){
            if(contrasena === contrasenas[i]){
                return prefijoExito + nombres[i] + "!";
            }else{
                return "Contraseña incorrecta";
            }
        }
    }
    return "correo invalido";
}

// En esta parte creamos cajas que van a guardar el elemento de nuestra esctructura HTML, basicamente es el enlace entre JS y HTML

const formulario = document.getElementById("formLogin");
const inputCorreo = document.getElementById("correo");
const inputClave = document.getElementById("contrasena");
const contadorDeCaracter = document.getElementById("contador-contrasena");
const mensaje = document.getElementById("mensaje");

// Creamos un evento o le colocamos un oido al formulario en html
// Colocamos un preventDefault que cancela la accion por defecto qune el navegador haria cunando ocurre un evento, sin detener el resto de js
// luego creamos dos cajas vacias que van a ser igual al valor que contengan los input correo y contraseña
// Luego creamos otra caja que va a contener el resultado de la funcion validar en la cual se van a ir como parametro los valores recibidos de los input
// luego validamos que dependiendo del resultado obtenido entonces tendra un color diferente
/* Por que dejaba de funcionar el verde y como lo solucione:
   El verde dejaba de aplicarse cuando el mensaje de extio variaba o cuando se alternaba entre intentos fallidos y exitos sin limpiar
   la clase anterior. Se soluciono usando startsWith(prefijoExito) para detectar el inicio del mensaje de extito y alternando classList.remove()
   y classList.add() entre "exito" y "error". */

formulario.addEventListener("submit", function(evento){
    evento.preventDefault();

    const correoIngresado = inputCorreo.value;
    const claveIngresada = inputClave.value;

    const resultado = validarLogin(correoIngresado,claveIngresada);

    mensaje.textContent = resultado;

    if(resultado.startsWith(prefijoExito)){
        mensaje.classList.remove("error");
        mensaje.classList.add("exito");
    }else{
        mensaje.classList.remove("exito");
        mensaje.classList.add("error");
    }
});

// Empezamos colocandole un oido o evento al inputClave para que en cuanto el usuario de click en este se desplace hacia arriba para que salga el mensaje cuando empiece a escribir
// Luego colocamos otro oido o evento que haga lo contrario que al usuario hacer click fuera del input entonces se oculte el mensaje
// Luego le colocamos un oido o evento que al usuario introducir datos entonces lleve la siguiente funcion
// Primero vamos a crear una caja dentro de la funcion que almacene el valor recibido en el input
// luego vamos a validar si la cantidad de caracteres recibidos en el valor del input es menor al minimo
// En caso de que sea menor entonces mostrara un mensaje indicando que faltan caracteres en rojo
// En caso de que sea mayor entonces mostrara un mensaje indicando que esta listo en verde

inputClave.addEventListener("focus", () => {
    contadorDeCaracter.classList.remove("oculto");
});

inputClave.addEventListener("blur", () => {
    contadorDeCaracter.classList.add("oculto");
});

inputClave.addEventListener("input", () =>{
    let contador = inputClave.value;
    if(contador.length < minimo){
        contadorDeCaracter.classList.remove("exito");
        contadorDeCaracter.classList.add("error");
        contadorDeCaracter.textContent = contador.length + " / " + minimo + " Faltan caracteres, deben de ser 8 o mas!";
    }else{
        contadorDeCaracter.classList.remove("error");
        contadorDeCaracter.classList.add("exito");
        contadorDeCaracter.textContent = contador.length + " / " + minimo + " Listo";
    }
});