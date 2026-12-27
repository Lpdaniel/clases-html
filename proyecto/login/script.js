// Parte C: login + registro
// Creamos una "base de datos" que es un array con objetos dentro

const usuarios = [
    {correo: "lpdaniel@gmail.com", contrasena: "ikoon2026", nombre: "Julio"},
    {correo: "maria@gmail.com", contrasena: "maria12345", nombre: "María"},
    {correo: "pedro@gmail.com", contrasena: "pedro2026", nombre: "Pedro"},
    {correo: "julio@gmail.com", contrasena: "daniel123", nombre: "Daniel"},
];

// Creamos una variable con un mensaje fijjo en caso de extio y un variable con el minimo de caracteres de la contrasena

const prefijoExito = "¡Bienvenido, ";
const minimo = 8;

// Funcion buscarUsuario
// Creamos una funcion llamada buscarUsuarios que toma el correo ingresado por el usuario, le quita los espacios con .trim() y valida si existe en la base de datos
// Si existe lo devuelve y sino entonces devuelve null

function buscarUsuario(correo){
    for(let i = 0; i < usuarios.length; i++){
        if(correo.trim().toLowerCase() === usuarios[i].correo.trim().toLowerCase()){
            return usuarios[i];
        }
    }
    return null;
}

// Funcion validarLogin
// Creamos una funcion llamada validarLogin que valida lo siguiente:
// Primero valida si la cantidad de caracteres ingresada por el usuario es menor al minimo requerido
// Si es menor entonces muestra un mensaje
// Si es mayor entonces sigue con lo siguiente:
// Creamos una variable que guarda el valor del resultado de la funcion creada anteriormente llamada buscarUsuario
// Luego validamos que el correo ingresado existe, sino existe entonces muestra un mensaje y si existe entonces pasa al siguiente paso
// Validando si la contrasena es igual al contrasena que pertenece a ese usuario, si es asi entonces devuelve el mensaje de exito con el nombre de ese usuario
// Sino es asi entonces devuelve un mensaje indicando el error

function validarLogin(correo,contrasena){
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

// Conexion entre hmtl y js, creamos variables que hacen la conexion para que se puedan extraer los valores de los elementos que estan en HTML

// Formulario Login
const tarjetaLogin = document.querySelector(".trj-login");
const formularioLogin = document.getElementById("formLogin");
const inputCorreo = document.getElementById("correo");
const inputClave = document.getElementById("contrasena");
const linkRegister = document.getElementById("linkRegister");
const contadorDeCaracter = document.getElementById("contador-contrasena");
const mensaje = document.getElementById("mensaje");

// Formulario Registro
const tarjetaRegister = document.querySelector(".trj-register");
const formularioRegister = document.getElementById("formRegister");
const inputNombre = document.getElementById("nombre-reg");
const inputCorreoReg = document.getElementById("correo-reg");
const inputContrasenaReg = document.getElementById("contrasena-reg");
const inputConfirmacion = document.getElementById("contrasena-reg2");
const linkLogin = document.getElementById("linkLogin");
const mensajeRegister = document.getElementById("mensaje-Register");

// Sistema de navegancion entre el login y registro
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

formularioLogin.addEventListener("submit", function(evento){
    evento.preventDefault();

    const correoIngresado = inputCorreo.value;
    const claveIngresada = inputClave.value;

    const resultado = validarLogin(correoIngresado, claveIngresada);

    mensaje.textContent = resultado;

    if(resultado.startsWith(prefijoExito)){
        mensaje.classList.remove("error");
        mensaje.classList.add("exito");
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
// - Segundo debemos de validar que los campos cumplan con los parametros  antes de hacer validaciones que requerian ver la base de datos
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
// Le notificamos al navegar que nos encargaremos de realizar las validaciones y que no recargue la pagina con preventDefault()
// Creamos las variables donde vamos a guardar el valor que el usuario ingreso gracias a la conexiones realizadas anteriormente
// luego creamos la variable que guardara el resultado de la funcion validarRegister con los valores ingresados por el usuario
// Luego modificamos la variable de mensajeRegister para que de el valor de la variable resultado
// Luego validamos si el resultado empieza con el prefijoExito en caso de que todo saliera bien y enviamos el nuevo objeto de usuario (con nombre y correo limpios con .trim()) a la base de datos con .push() para que quede registrado
// Y le cambiamos el color al mensaje a verde y reiniciamos el formulario
// En caso de que no este correcto entonces el resultado se pondra en rojo
// Si registro un usuario y luego trato de logearme con el ahi mismo sin refrescar la pagina entonces me dara positivo porque la memoria todavia tiene el valor nuevo ingresado
// Pero si refresco la pagina entonces el valor va a desaparecer y al hacer login validara los valores que tengo fijos en mi base de datos

// Explicacion del trim() y del toLowerCase()
// El trim() lo que hace es que quita los espacios sobrantes que se encuentran delante o detras, pero deja intacto los espacios que estan en el medio
// El toLowerCase() lo que hace es que pasa cualquier texto que este en mayuscula a miniscula

formularioRegister.addEventListener("submit", function(evento){
    evento.preventDefault();

    const nombreIngresado = inputNombre.value;
    const correoIngresado = inputCorreoReg.value;
    const contrasenaIngresadaReg = inputContrasenaReg.value;
    const confirmacionIngresada = inputConfirmacion.value;

    const resultado = validarRegister(nombreIngresado, correoIngresado, contrasenaIngresadaReg, confirmacionIngresada);

    mensajeRegister.textContent = resultado;
    if(resultado.startsWith(prefijoExito)){
        usuarios.push({
            nombre: nombreIngresado.trim(),
            correo: correoIngresado.trim().toLowerCase(),
            contrasena: contrasenaIngresadaReg
        });
        mensajeRegister.classList.remove("error");
        mensajeRegister.classList.add("exito");
        formularioRegister.reset();
    }else{
        mensajeRegister.classList.remove("exito");
        mensajeRegister.classList.add("error");
    }
});

