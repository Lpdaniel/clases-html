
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
const tarjeta = document.getElementById("tarjetas");

// Creamos un evento o le colocamos un oido al formulario en html
// Colocamos un preventDefault que cancela la accion por defecto qune el navegador haria cunando ocurre un evento, sin detener el resto de js
// luego creamos dos cajas vacias que van a ser igual al valor que contengan los input correo y contraseña
// Luego creamos otra caja que va a contener el resultado de la funcion validar en la cual se van a ir como parametro los valores recibidos de los input
// luego validamos que dependiendo del resultado obtenido entonces tendra un color diferente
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

// En esta etapa le colocamos un oido o evento al input correo para que oculte el mensaje debajo del input de contraseña si lo tocan
// luego le colocamos un oido o evento al input contraseña para que cuando el usuario introduzca algo entonces aparezca el mensaje de abajo que sera el contador
// luego le colocamos un oido o evento al input contraseña para que cuando el usuario introduzca algo entonces aparezca el mensaje
// mensaje que va a llevar la cantidad de caracteres introducidos y la cantidad minima que se espera
// En caso de que llegue a la cantidad entonces el mensaje aparecera en verdad como listo

inputCorreo.addEventListener("focus", () =>{
    contadorDeCaracter.classList.add("oculto");
});

inputClave.addEventListener("input", () =>{
    contadorDeCaracter.classList.remove("oculto");
});

inputClave.addEventListener("input", () =>{
    let contador = inputClave.value;
    if(contador.length < minimo){
        contadorDeCaracter.classList.remove("exito");
        contadorDeCaracter.classList.add("error");
        contadorDeCaracter.textContent = contador.length + " / " + minimo + "Faltan caracteres, deben de ser 8 o mas!";
    }else{
        contadorDeCaracter.classList.remove("error");
        contadorDeCaracter.classList.add("exito");
        contadorDeCaracter.textContent = contador.length + " / " + minimo + "Listo";
    }
});

// creamos la funcion invertir que va llevar como parametro lista, la cual va a ser un arrays
// Creamos dos validaciones para evitar que la lista venga con un solo valor y evitar que la lista venga vacia indicando un mensaje que esta no puede ser 1 o no puede estar vacia ya que no sera posible invertirla
// Dentro de la funcion creamos una caja que va a llevar la nueva lista que va a ser la invertida
// luego creamos una estructura for que va a recorrer el arrays recibido de manera inversa diciendo que i es igual a la cantidad de indices del arrays recibido menos 1
// Y la condicion sera que mientas i sea mayor o igual o 0 entonces le quite 1
// entonces dentro del for para capturar ese recorrido vamos haciendo push en la nueva lista segun las posiciones que vaya recorriendo i
// y al final entonces retorna la nueva lista con los valores invertidos

function invertir(lista){
    if(lista.length === 1){
        return "La cantidad de valores debe de ser mas de 1 para poder ser invertido";
    }
    if(lista.length <= 0){
        return "La lista no puede estar vacia";
    }
    const nuevaLista = [];
    for(let i = lista.length -1; i >= 0; i--){
        nuevaLista.push(lista[i]);
    }

    return nuevaLista;
}

console.log(invertir([1,2,3,4,5,6,7,8,9,10]));
console.log(invertir(["a"]));
console.log(invertir([]));
















































// function validarLogin(correo, contrasena){
    
//     if (contrasena.length < minimo){
//         return "La contraseña debe de tener 8 o mas de 8 caracteres";
//     }

//     for(let i = 0; i < correos.length; i++){
        
//         if(correo === correos[i]){
            
//             if(contrasena === contrasenas[i]){
//                 return prefijoExito + nombres[i] + "!"
//             }else{
//                 return "Contrasena incorrecta";
//             }
            
//         }
//     }
//     return "El correo ingresado no es valido";
// }
    
// //Funcion de escucha par usar el validarLogin desde el formulario     

// const formulario = document.getElementById("formLogin");
// const inputCorreo = document.getElementById("correo");
// const inputClave = document.getElementById("contrasena");
// const mensaje = document.getElementById("mensaje");
// const contadorDeCaracter = document.getElementById("contador-contrasena");

// formulario.addEventListener("submit", function(evento){
//     evento.preventDefault();

//     const correoIngresado = inputCorreo.value;
//     const claveIngresada = inputClave.value;

//     const resultado = validarLogin(correoIngresado, claveIngresada);

//     mensaje.textContent = resultado;

//     if(resultado.startsWith(prefijoExito)){
//         mensaje.classList.remove("error");
//         mensaje.classList.add("exito");
//     }else{
//         mensaje.classList.remove("exito");
//         mensaje.classList.add("error");
//     }
// });

// inputClave.addEventListener("input", () =>{
//     let contador = inputClave.value;
//     if(contador.length < minimo){
//         contadorDeCaracter.classList.remove("oculto");
//         contadorDeCaracter.classList.add("error");
//         contadorDeCaracter.textContent = contador.length + " / " + minimo + " Faltan caracteres;"
//     }else{
//         contadorDeCaracter.classList.remove("error");
//         contadorDeCaracter.classList.add("exito");
//         contadorDeCaracter.textContent = contador.length + " / " + minimo + " Listo";
//     }
// });