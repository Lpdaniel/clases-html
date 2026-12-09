/* Adqui te dejo mis predicciones:
console.log(8 > 8); //false
console.log(8 >= 8); //true
console.log("5" === 5); //false 
console.log(true && false); //false
console.log(true || false); //true
console.log(!true); //false

const temperatura = 25;

if (temperatura > 30) {
    console.log("Calor");

} else if (temperatura > 20) {
    console.log("Agradable"); //Agradable

} else if (temperatura > 10) {
    console.log("Fresco");

} else {
    console.log("Frío");
}*/

console.log(8 > 8);
console.log(8 >= 8);
console.log("5" === 5);
console.log(true && false);
console.log(true || false);
console.log(!true);

const temperatura = 15;
if (temperatura > 30) {
    console.log("Calor");
}else if (temperatura > 20){
    console.log("Agradable");
}else if (temperatura > 10) {
    console.log("Fresco");
}else {
    console.log("Frío");
}

// 1. Guardar la nota del estudiante en una variable
// 2. Si la nota es menor que 0 o mayor que 100 -> avisar "Nota invalida"
// 3. Si No, Si la nota es mayor o igual a 90 -> entregar "A - Excelente"
// 4. Si No, Si la nota es mayor o igual a 80 -> entregar "B - Muy bien"
// 5. Si No, Si la nota es mayor o igual a 70 -> entregar "C - Bien"
// 6. Si No, Si la nota es mayor o igual a 60 -> entregar "D - Suficiente"
// 7. Es menor de 60 -> entregar "F - Reprobado"

const nota = 60;

if (nota < 0 || nota > 100){
    console.log("Nota invalida");
}else if (nota >= 90){
    console.log("A - Excelente");
}else if(nota >= 80){
    console.log("B - Muy bien");
}else if(nota >= 70){
    console.log("C - Bien");
}else if(nota >= 60){
    console.log("D - Suficiente");
}else{
    console.log("F - Reprobado");
}

// 1. Guardar el correo y la contraseña correctos del usuario
// 2. Guardar el correo y la contraseña que escribió el usuario
// 3. Si la contraseña escrita tiene menos de 8 letras -> avisar "muy corta"
// 4. Si No, Si el correo no coincide -> avisar "correo no registrado"
// 5. Si No, Si la contraseña no coincide -> avisar "contraseña no registrada"
// 6. Si todo esta correcto dar bienvenida al usuario

const correoGuardado = "lpdaniel@gmail.com";
const contrasenaGuardada = "ikoon2026";

const correoIngresado = "lpdaniel@gmail.com";
const contrasenaIngresada = "ikoon2026";

/* Porque la longitud va primero?, estuve pensando en cual seria el orden y pensando en los 
logins a los que entrado y visto y tambien por logica, yo pediria que todos los campos tuvieran 
lo basico antes de ir a la base de datos a validar, porque si un campo no cumple desde el login 
entonces no vale la pena que vaya a ver la base de datos para validar porque ya se que no 
cumplira, entonces por eso pense que la longitud iba primero y ya si luego iban las comparaciones 
entre lo guardado y lo ingresado.

tambien existe otra forma que es "if ((anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0), 
esta tambien es bastante elegante y lleva menos linea.*/

// Caso 1: contraseña "ikoon20" -> "debe tener al menor 8 caracteres"
// Caso 2: Correo "lpdaniel@gmal.com" -> "El correo no esta registrado"
// Caso 3: Contraseña "ikoon2025" -> "Contraseña incorrecta"

if(contrasenaIngresada.length < 8){
    console.log("La contraseña debe tener al menos 8 caracteres");
} else if (correoIngresado !== correoGuardado){
    console.log("El correo no está registrado");
} else if (contrasenaIngresada !== contrasenaGuardada){
    console.log("Contraseña incorrecta");
} else {
    console.log("¡Bienvenido, Julio!");
}

// 1. Guardar el año que se quiere evaluar en una variable
// 2. Si el año es divisible exactamente entre 400 -> avisar "Año bisiesto (múltiplo de 400)"
// 3. Si No, Si el año es divisible exactamente entre 100 -> avisar "Año NO bisiesto (múltiplo de 100)"
// 4. Si No, Si el año es divisible exactamente entre 4 -> avisar "Año bisiesto (múltiplo de 4)"
// 5. Si No cumple ninguna de las anteriores -> avisar "Año no bisiesto"

const anio = 2024;

if (anio % 400 === 0) {
    console.log("Año bisiesto (múltiplo de 400)");
} else if (anio % 100 === 0) {
    console.log("Año NO bisiesto (múltiplo de 100)");
} else if (anio % 4 === 0) {
    console.log("Año bisiesto (múltiplo de 4)");
} else {
    console.log("Año no bisiesto");
}