// Parte C: login + registro
// Creamos una "base de datos" que es un array con objetos dentro, esta va a funcionar siempre que no se encuentre ningun usuario en el localstorage

const usuariosIniciales = [
    {correo: "lpdaniel@gmail.com", contrasena: "ikoon2026", nombre: "Julio"},
    {correo: "maria@gmail.com", contrasena: "maria12345", nombre: "María"},
    {correo: "pedro@gmail.com", contrasena: "pedro2026", nombre: "Pedro"},
    {correo: "julio@gmail.com", contrasena: "daniel123", nombre: "Daniel"},
];

// Creamos una variable con un mensaje fijo en caso de exito y una variable con el minimo de caracteres de la contrasena

const prefijoExito = "¡Bienvenido(a)(a), ";
const minimo = 8;

// Funcion cargarUsuarios()
// Funcion para extraer los usuarios que estan registrados en la memoria del localstorage y poder validar para entrar al sistema o a la hora de crear un nuevo usuario
// Creamos la funcion cargarUsuarios que nos va a traer los usuarios que tenemos en el localStorage
// Dentro creamos una constante que guarda lo que hay en localStorage bajo la clave "usuarios"
// Si es null (todavia no hay nada guardado), devolvemos una copia de usuariosIniciales con [...usuariosIniciales] para no dañar el arreglo original en memoria
// Si ya hay algo guardado, lo desempaquetamos con JSON.parse() para volver a tenerlo como array

function cargarUsuarios(){
    const guardados = localStorage.getItem("usuarios");
    if(guardados === null){
        // Si usáramos return usuariosIniciales, estaríamos manipulando el arreglo original al hacer push.
        // Con esto creamos una copia del arreglo de respaldo para que el original no se vea alterado.
        return [...usuariosIniciales];
    }
    return JSON.parse(guardados);
}

// Creamos esta constante que va a contener el resultado de la funcion cargarUsuarios, o sea el array activo de usuarios con el que vamos a trabajar
const usuariosRegistrados = cargarUsuarios();

// Funcion guardarUsuarios()
// Toma el array usuariosRegistrados (con los usuarios cargados mas los nuevos que se hayan agregado), lo empaqueta a texto con JSON.stringify() y lo guarda en localStorage para que no se pierda al recargar
function guardarUsuarios(){
    localStorage.setItem("usuarios", JSON.stringify(usuariosRegistrados));
}

// Funcion buscarUsuario
// Limpia el correo recibido (sin espacios extremos y en minúsculas) y usa .find() sobre usuariosRegistrados
// pasándole un callback que compara cada usuario (u) con el correo limpio. Si no hay coincidencia, .find()
// devuelve undefined y el operador || null lo convierte en null.
function buscarUsuario(correo){
    const correoLimpio = correo.trim().toLowerCase();
    const usuarioEncontrado = usuariosRegistrados.find((u) => {
        return u.correo.trim().toLowerCase() === correoLimpio;
    });
    return usuarioEncontrado || null;
}

// Funcion validarLogin
// Creamos una funcion llamada validarLogin que valida lo siguiente:
// Primero valida si la cantidad de caracteres ingresada por el usuario es menor al minimo requerido
// Si es menor entonces muestra un mensaje
// Si es mayor entonces sigue con lo siguiente:
// Creamos una variable que guarda el valor del resultado de la funcion creada anteriormente llamada buscarUsuario
// Luego validamos que el correo ingresado existe, sino existe entonces muestra un mensaje y si existe entonces pasa al siguiente paso
// Validando si la contrasena es igual a la contrasena que pertenece a ese usuario, si es asi entonces devuelve el mensaje de exito con el nombre de ese usuario
// Sino es asi entonces devuelve un mensaje indicando el error

function validarLogin(correo, contrasena){
    if(contrasena.length < minimo){
        return "La contraseña debe de contener 8 o mas caracteres";
    }

    const usuario = buscarUsuario(correo);

    if(usuario === null){
        return "Correo invalido";
    }

    if(contrasena === usuario.contrasena){
        return prefijoExito + usuario.nombre + "!";
    }else{
        return "Contraseña incorrecta";
    }
}

// Conexion entre html y js, creamos variables que hacen la conexion para que se puedan extraer los valores de los elementos que estan en HTML

// Formulario Login
const tarjetaLogin = document.querySelector(".trj-login");
const formularioLogin = document.getElementById("formLogin");
const inputCorreo = document.getElementById("correo");
const inputClave = document.getElementById("contrasena");
const linkRegister = document.getElementById("linkRegister");
const contadorDeCaracter = document.getElementById("contador-contrasena");
const mensaje = document.getElementById("mensaje");
// Conectamos el checkbox de "Remember me" usando su id en el HTML para poder leer su propiedad .checked (que es booleana: true o false)
const checkRemember = document.getElementById("remembermy");

// Formulario Registro
const tarjetaRegister = document.querySelector(".trj-register");
const formularioRegister = document.getElementById("formRegister");
const inputNombre = document.getElementById("nombre-reg");
const inputCorreoReg = document.getElementById("correo-reg");
const inputContrasenaReg = document.getElementById("contrasena-reg");
const inputConfirmacion = document.getElementById("contrasena-reg2");
const linkLogin = document.getElementById("linkLogin");
const mensajeRegister = document.getElementById("mensaje-Register");

// Autocompletar "Remember me" al cargar la pagina
// Buscamos si en localStorage hay una clave "sesion" guardada de un inicio de sesion anterior
// Si no es null (o sea que si hay un correo guardado), lo ponemos de una vez en el input del correo y marcamos el checkbox en true
const correoGuardado = localStorage.getItem("sesion");

if(correoGuardado !== null){
    inputCorreo.value = correoGuardado;
    checkRemember.checked = true;
}

// Sistema de navegacion entre el login y registro
// Al hacer clic en los enlaces prevenimos el salto con preventDefault(), alternamos la clase "oculto" entre tarjetas y limpiamos los mensajes anteriores

linkRegister.addEventListener("click", (evento) => {
    evento.preventDefault();
    tarjetaLogin.classList.add("oculto");
    tarjetaRegister.classList.remove("oculto");
    mensaje.textContent = "";
});

linkLogin.addEventListener("click", (evento) => {
    evento.preventDefault();
    tarjetaRegister.classList.add("oculto");
    tarjetaLogin.classList.remove("oculto");
    mensajeRegister.textContent = "";
});

// Evento submit del Login
// Creamos un evento o le colocamos un oido al formulario en html
// Colocamos un preventDefault que cancela la accion por defecto que el navegador haria cuando ocurre un evento, sin detener el resto de js
// Luego creamos dos cajas que van a ser igual al valor que contengan los input correo y contraseña
// Luego creamos otra caja que va a contener el resultado de la funcion validarLogin con los valores recibidos de los input
// Luego mostramos el resultado en pantalla y validamos que dependiendo del resultado obtenido entonces tendra un color diferente (verde o rojo)
// Si el login salio bien, revisamos si el checkbox "Remember me" esta marcado: si lo esta, guardamos el correo limpio en "sesion"; si no, borramos "sesion" con removeItem

formularioLogin.addEventListener("submit", function(evento){
    evento.preventDefault();

    const correoIngresado = inputCorreo.value;
    const claveIngresada = inputClave.value;

    const resultado = validarLogin(correoIngresado, claveIngresada);

    mensaje.textContent = resultado;

    if(resultado.startsWith(prefijoExito)){
        mensaje.classList.remove("error");
        mensaje.classList.add("exito");

        if(checkRemember.checked === true){
            localStorage.setItem("sesion", correoIngresado.trim().toLowerCase());
        }else{
            localStorage.removeItem("sesion");
        }
    }else{
        mensaje.classList.remove("exito");
        mensaje.classList.add("error");
    }
});

// Eventos del contador de caracteres en la contraseña del Login (focus, blur e input)
// Empezamos colocandole un oido al inputClave para que al dar clic se quite la clase oculto y aparezca el contador
// Luego colocamos otro oido para que al hacer clic fuera del input se vuelva a ocultar el mensaje
// Luego colocamos un oido al evento input para que mientras escriba valide si la cantidad de caracteres es menor al minimo (rojo) o cumple con los 8 o mas caracteres (verde)

inputClave.addEventListener("focus", () => {
    contadorDeCaracter.classList.remove("oculto");
});

inputClave.addEventListener("blur", () => {
    contadorDeCaracter.classList.add("oculto");
});

inputClave.addEventListener("input", () => {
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

// Funcion validarRegister
// Creamos una funcion que se llame validarRegister que acepte los parametros nombre, correo, contrasena, confirmacion
// Porque escogi este orden?: Basicamente porque primero debemos de validar lo que se pueda en el front-end antes de hacerle consultas al back-end
// - Primero tenemos que validar que los campos no esten vacios antes de empezar a hacer consultar mas especificas
// - Segundo debemos de validar que los campos cumplan con los parametros antes de hacer validaciones que requerian ver la base de datos
// Entonces creamos las validaciones para validar que los campos no esten vacios con sus respectivos mensajes indicando que campo y que no debe estar vacio
// Creamos la validacion de que la contrasena no puede ser menor a 8 caracteres
// Creamos la validacion de que la contrasena en confirmacion sea igual a la contrasena ingresada anteriormente
// Por ultimo hacer una validacion que requiere ver la base de datos que es si el correo utilizado ya se utilizo anteriormente
// Si todo esta correcto entonces devuelve el prefijoExito mas el nombre ingresado por el usuario sin espacios extra (.trim()) y un signo de admiracion

function validarRegister(nombre, correo, contrasena, confirmacion){
    if(nombre.trim() === ""){
        return "El campo nombre no puede estar vacio";
    }
    if(correo.trim() === ""){
        return "El campo correo no puede estar vacio";
    }

    // Pongo esta validacion aca porque se supone que luego de validar que el campo no esta vacio deberia de validar que cumpla con los parametros antes
    // de pasar a validar los demas campos que siguen

    if(!correo.includes("@")){
        return "El correo debe contener un @"
    }
    if(contrasena === ""){
        return "El campo contrasena no puede estar vacio";
    }
    if(confirmacion === ""){
        return "Debe volver a ingresar una contrasena no puede estar vacio";
    }
    if(contrasena.length < minimo){
        return "La contrasena debe contener 8 o mas de 8 caracteres";
    }
    if(confirmacion !== contrasena){
        return "La contrasena debe de ser la misma insertada anteriormente";
    }

    const correoUsuario = buscarUsuario(correo);

    if(correoUsuario !== null){
        return "Este correo ya esta registrado, intenta con otro";
    }

    return prefijoExito + nombre.trim() + "!";
}

// Evento con funcion al formularioRegister
// Creamos un evento que se ejecute al hacer submit en el formulario formularioRegister
// Le notificamos al navegador que nos encargaremos de realizar las validaciones y que no recargue la pagina con preventDefault()
// Creamos las variables donde vamos a guardar el valor que el usuario ingreso gracias a las conexiones realizadas anteriormente
// Luego creamos la variable que guardara el resultado de la funcion validarRegister con los valores ingresados por el usuario
// Luego modificamos la variable de mensajeRegister para que de el valor de la variable resultado
// Luego validamos si el resultado empieza con el prefijoExito en caso de que todo saliera bien, metemos el usuario nuevo con .push() en usuariosRegistrados y llamamos a guardarUsuarios() para que quede guardado en localStorage aunque refresque la pagina
// Y le cambiamos el color al mensaje a verde y reiniciamos el formulario
// En caso de que no este correcto entonces el resultado se pondra en rojo

// Explicacion del trim() y del toLowerCase()
// El trim() lo que hace es que quita los espacios sobrantes que se encuentran delante o detras, pero deja intacto los espacios que estan en el medio
// El toLowerCase() lo que hace es que pasa cualquier texto que este en mayuscula a minuscula

formularioRegister.addEventListener("submit", function(evento){
    evento.preventDefault();

    const nombreIngresado = inputNombre.value;
    const correoIngresado = inputCorreoReg.value;
    const contrasenaIngresadaReg = inputContrasenaReg.value;
    const confirmacionIngresada = inputConfirmacion.value;

    const resultado = validarRegister(nombreIngresado, correoIngresado, contrasenaIngresadaReg, confirmacionIngresada);

    mensajeRegister.textContent = resultado;

    if(resultado.startsWith(prefijoExito)){
        usuariosRegistrados.push({
            nombre: nombreIngresado.trim(),
            correo: correoIngresado.trim().toLowerCase(),
            contrasena: contrasenaIngresadaReg
        });
        guardarUsuarios();
        mensajeRegister.classList.remove("error");
        mensajeRegister.classList.add("exito");
        formularioRegister.reset();
    }else{
        mensajeRegister.classList.remove("exito");
        mensajeRegister.classList.add("error");
    }
});

/* Comentarios de la clase:

DevTools -> Application -> Local Storage (http://127.0.0.1:5500):
En la clave "usuarios" veo un texto en formato JSON (un arreglo de objetos convertido a string).
Estan los 4 usuarios iniciales y en la posicion 4 sale el usuario nuevo que registre (hillary@gmail.com).
Y tambien luego de la implementacion remeberme entonces veo una nueva clave de sesion con el correo que decidi recordar por ultima vez

Por que esto no seria seguro en una web real:
Porque todo queda del lado del navegador del cliente y las contraseñas estan en texto plano sin cifrar. Cualquiera que abra DevTools puede ver, editar o borrar lo que hay ahi, y si hay un script malicioso (XSS) 
podria robarlo. En una web real eso se maneja en un servidor con base de datos y contraseñas hasheadas.

Trampa 1 (usuarios.push is not a function):
Si por error no convierto lo que viene de localStorage con JSON.parse(), me queda como string y al hacer .push() revienta porque un string no tiene ese metodo.

Trampa 2 (5to usuario en usuariosIniciales):
Si ya existe "usuarios" en localStorage y agrego un 5to usuario a usuariosIniciales, al recargar no va a entrar porque cargarUsuarios() se va por la rama de JSON.parse(guardados). Mientras desarrollo lo arreglo borrando "usuarios" en DevTools o corriendo localStorage.removeItem("usuarios") y recargando.

*/

/*
Respuesta a preguntas:

¿Qué devuelve find cuando no encuentra nada?
Devuelve undefined.

¿Qué compara validarLogin? (usuario === null)
Compara si el usuario es exactamente null. Si buscarUsuario devolviera undefined, la comparación no lanza error por sí sola: da false, se salta el if y luego revienta al intentar leer usuario.contrasena.

¿Es undefined === null?
No, da false (no lanza error).

¿Y qué pasa en el registro? (correoUsuario !== null)
Tampoco da error por comparar: undefined !== null da true, así que el registro cree que el correo ya está ocupado y rechaza correos nuevos válidos.

Por qué lo arreglé dentro de buscarUsuario:
Porque tanto validarLogin como validarRegister dependen de buscarUsuario (y si mañana agrego un tercer lugar que busque usuarios, solo tengo que mantener la regla de devolver null en un único sitio).
*/

/*
Paso 3 - Resultados de pruebas (Parte C):
1. Login con usuario existente y contraseña correcta (lpdaniel@gmail.com / ikoon2026) -> "¡Bienvenido(a), Julio!" (verde).
2. Login con correo que no existe (nadie@gmail.com) -> "Correo invalido" (rojo).
3. Login con correo en MAYÚSCULAS (LPDANIEL@GMAIL.COM) -> "¡Bienvenido(a), Julio!" (verde).
4. Login con espacios delante o detrás ("  lpdaniel@gmail.com  ") -> "¡Bienvenido(a), Julio!" (verde).
5. Login con contraseña incorrecta -> "Contraseña incorrecta" (rojo).
6. Registro con correo ya existente -> "Este correo ya esta registrado, intenta con otro" (rojo).
7. Registro con correo nuevo -> recargar página -> login con él -> "¡Bienvenido(a), <Nombre>!" (verde; persistido en localStorage["usuarios"]).
*/