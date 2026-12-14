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
const correoGuardado = "lpdaniel@gmail.com";
const contrasenaGuardada = "ikoon2026";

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
    return "¡Bienvenido Julio!";
}

const formulario = document.getElementById("formLogin");
const inputCorreo = document.getElementById("correo");
const inputClave = document.getElementById("contrasena");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(evento){
    evento.preventDefault();

    const correoIngresado = inputCorreo.value;
    const claveIngresada = inputClave.value;

    const resultado = validarLogin(correoIngresado, claveIngresada);

    mensaje.textContent = resultado;

    if(resultado === "¡Bienvenido Julio!"){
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

const contadorDeCaracter = document.getElementById("contador-contrasena");
const minimo = 8;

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