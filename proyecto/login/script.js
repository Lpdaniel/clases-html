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

const correoGuardado = "lpdaniel@gmail.com";
const contrasenaGuardada = "ikoon2026";
const mensajeExito = "¡Bienvenido Julio!";

function validarLogin(correo, contrasena){
    if (contrasena.length < 8){
        return "La contraseña debe de tener 8 o mas de 8 caracteres";
    }
    if (correo !== correoGuardado){
        return "Este correo no se encuentra registrado";
    }
    if (contrasena !== contrasenaGuardada){
        return "La contraseña no coincide";
    }
    return mensajeExito;
}

const formulario = document.getElementById("formLogin");
const inputCorreo = document.getElementById("correo");
const inputClave = document.getElementById("contrasena");
const mensaje = document.getElementById("mensaje");
const contadorDeCaracter = document.getElementById("contador-contrasena");
const minimo = 8;

formulario.addEventListener("submit", function(evento){
    evento.preventDefault();

    const correoIngresado = inputCorreo.value;
    const claveIngresada = inputClave.value;

    const resultado = validarLogin(correoIngresado, claveIngresada);

    mensaje.textContent = resultado;

    if(resultado === mensajeExito){
        mensaje.classList.remove("error");
        mensaje.classList.add("exito");
    }else{
        mensaje.classList.remove("exito");
        mensaje.classList.add("error");
    }
});

// 1. Crea una constante llamada "contadorDeCaracter" para conectar el párrafo del contador desde el HTML usando su ID.
// 2. Crea una constante llamada "minimo" y guárdale el número 8.
// --- LÓGICA DEL CONTADOR EN VIVO ---
// 3. Agrega un escuchador de eventos al campo de contraseña ("inputClave") para detectar cuando el usuario escriba ('input').
// 4. Dentro del evento, crea una constante llamada "longitud" que guarde cuántos caracteres lleva escritos el usuario.
// 5. Usa una condición (if) para revisar si "longitud" es menor que "minimo":
// 6. Si es menor: cambia el texto del contador para mostrar cuántos lleva, el mínimo y que aún faltan caracteres.
// 7. Quítale la clase 'exito' y agrégale la clase 'error'.
// 8. En caso contrario (else, si ya alcanzó o superó el mínimo):
// 9. Cambia el texto del contador para mostrar que la cantidad de caracteres es válida.
// 10. Quítale la clase 'error' y agrégale la clase 'exito'.
// --- EXTRA: MOSTRAR Y OCULTAR EL CONTADOR ---
// 11. Agrega un escuchador de eventos a "inputClave" para detectar cuando el usuario haga clic o entre al campo ('focus').
// 12. Dentro de este evento, quítale la clase 'oculto' a "contadorDeCaracter" para que aparezca en pantalla.
// 13. Agrega otro escuchador de eventos a "inputClave" para detectar cuando el usuario salga del campo ('blur').
// 14. Dentro de este evento, agrégale la clase 'oculto' a "contadorDeCaracter" para volver a esconderlo.


inputClave.addEventListener("focus", () => {
    contadorDeCaracter.classList.remove("oculto");
});

inputClave.addEventListener("blur", () => {
    contadorDeCaracter.classList.add("oculto");
});

inputClave.addEventListener("input", ()=>{
    const longitud = inputClave.value.length;

    if(longitud < minimo){
        contadorDeCaracter.textContent = longitud + " / " + minimo + " faltan caracteres aun";
        contadorDeCaracter.classList.remove("exito");
        contadorDeCaracter.classList.add("error");
    }else{
        contadorDeCaracter.textContent = longitud + " / " + minimo + " cantidad de caracteres valido";
        contadorDeCaracter.classList.remove("error");
        contadorDeCaracter.classList.add("exito");
    }
});