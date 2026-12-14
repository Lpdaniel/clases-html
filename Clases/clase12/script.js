/*
1. Recibe un número.
2. Multiplica ese número por 2 y entrega el resultado.
*/
function doble(n){
    return n * 2;
}

/*
1. Recibe un número.
2. Multiplica ese número por 2 y lo muestra directamente en la consola, pero no entrega ningún valor guardado.
*/
function mostrarDoble(n){
    console.log(n * 2);
}

/*
1. Entrega el texto "Adiós" y finaliza la función de inmediato.
2. El mensaje "¿Llegué?" nunca se muestra porque la función ya terminó en el paso anterior.
*/
function despedir() {
    return "Adiós";
    console.log("¿Llegué?");
}

// Mis predicciones
// Esto da 10
console.log(doble(5));
// Esto da 12
console.log(doble(doble(3)));
// Esto da 8
const a = mostrarDoble(4);
//undefine
console.log(a);
// Esto da "Adios ya que el return hace que no llegue hasta el console.log"
console.log(despedir());

/*
1. Recibe la fecha de nacimiento y la fecha actual en formato numérico (AñoMesDía).
2. Resta ambas fechas y divide el resultado entre 10,000 para aislar los años.
3. Redondea hacia abajo para eliminar los decimales y obtener solo los años cumplidos.
4. Entrega la edad exacta.
*/
function calcularEdad(fechaNacimiento,fechaActual){
    const edad = Math.floor((fechaActual - fechaNacimiento) / 10000);
    return edad;
}

console.log(calcularEdad(20030708,20261209));

/*
1. Recibe un año.
2. Verifica si el año es divisible entre 4 pero no entre 100, O si es divisible directamente entre 400.
3. Si cumple alguna de las dos reglas, confirma que es bisiesto (verdadero); de lo contrario, indica que no lo es (falso).
*/
function esBisiesto(anio){
    return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}

console.log(esBisiesto(2024));
console.log(esBisiesto(2023));
console.log(esBisiesto(2000));
console.log(esBisiesto(1900));

/*
1. Recibe una calificación numérica.
2. Revisa que la calificación este dentro del rango de 0 a 100
3. Evalúa el puntaje de mayor a menor para asignar una letra y un mensaje:
   - De 90 en adelante: "A - Excelente".
   - De 80 a 89: "B - Muy bien".
   - De 70 a 79: "C - Bien".
   - De 60 a 69: "D - Suficiente".
4. Si no alcanza ninguno de esos rangos (menor a 60), entrega "F - Reprobado".
*/
function obtenerCalificacion(nota){
    if (nota > 100 || nota < 0){
        return "Calificacion invalida";
    }
    if (nota >= 90){
        return "A - Excelente";
    }
    if (nota >= 80){
        return "B - Muy bien";
    }
    if (nota >= 70){
        return "C - Bien";
    }
    if (nota >= 60){
        return "D - Suficiente";
    }
    return "F - Reprobado";
}

console.log(obtenerCalificacion(100));
console.log(obtenerCalificacion(80));
console.log(obtenerCalificacion(70));
console.log(obtenerCalificacion(60));
console.log(obtenerCalificacion(-59));

/*
1. Guarda un correo y una contraseña válidos como referencia.
2. Recibe el correo y la contraseña ingresados por el usuario.
3. Revisa primero que la contraseña tenga al menos 8 caracteres; si tiene menos, avisa del error.
4. Comprueba si el correo ingresado coincide con el guardado; si no, avisa que no está registrado.
5. Verifica si la contraseña coincide con la guardada; si no, avisa que es incorrecta.
6. Si pasa todas las revisiones sin errores, entrega el mensaje de bienvenida.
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

console.log(validarLogin("lpdaniel@gmail.com","ikoon")); // Caso 1
console.log(validarLogin("lpdaniel@gmil.com","ikoon2026")); // Caso 2
console.log(validarLogin("lpdaniel@gmail.com","ikoon206")); // Caso 3
console.log(validarLogin("lpdaniel@gmail.com","ikoon2026")); // Caso 4

/* Compáralo con la clase 11, donde tenías que cambiar variables a mano para cada caso. 
¿Qué ventaja ves? Responde en un comentario. 

Bueno la ventaja que veo es que como la validación del login esta en una funcion, puedo validar
mas rapido y directo, desde el console.log la veracida de un correo y una contraseña
antes tenia que manipular la variable y encima luego tenia que hacer el llamo, ahora hago todo desde el mismo llamado*/

/*
RETO 1:
1. Recibe un año.
2. Llama a la función esBisiesto pasándole ese mismo año para saber si es verdadero o falso.
3. Si es bisiesto, devuelve 29 días; de lo contrario, devuelve 28 días.
*/
function diasDeFebrero(anio){
    if(esBisiesto(anio)){
        return 29;
    }else {
        return 28;
    }
}

console.log(diasDeFebrero(2024));
console.log(diasDeFebrero(1900));

/*
RETO 2:
1. Recibe tres números (a, b y c).
2. Comprueba si 'a' es mayor o igual que 'b' Y también mayor o igual que 'c'; si es así, devuelve 'a'.
3. Si no, comprueba si b es mayor o igual que 'c'; si es así, devuelve 'b'.
4. Si ninguno de los dos anteriores ganó, significa que 'c' es el mayor (o empata con todos), así que devuelve 'c'.

Nota: No hace falta volver a comparar 'b' con 'a' en la segunda condición. 
Si el programa llega a esta línea, significa que 'a' ya falló la primera prueba 
y quedó descartado como el número mayor (ya sea porque perdió contra 'b' o porque 
perdió contra 'c'). 

Incluso en el caso donde 'a' fuera mayor que 'b', el único motivo por el que 'a' 
pudo fallar arriba es porque 'c' era todavía más grande que 'a' (y por lógica, 
también más grande que 'b'). Por lo tanto, repetir la comparación contra 'a' es 
redundante y basta con enfrentar directamente a 'b' contra 'c'.
*/

function mayorDeTres(a, b, c){
    if (a >= b && a >= c){
        return a;
    }
    if (b >= c){
        return b;
    }
    return c;
}

console.log(mayorDeTres(1,2,3)); //Caso 1
console.log(mayorDeTres(9,2,5)); //Caso 2
console.log(mayorDeTres(4,8,1)); //Caso 3
console.log(mayorDeTres(7,7,2)); //Caso 4
console.log(mayorDeTres(5,5,5)); //Caso 5