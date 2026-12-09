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


// 1. Guardo la nota en una caja
// 2. Pregunto cual es la nota del estudiante
// 3. Valido cual es la nota que le corresponde
// 4. Le entrego su calificacion

const nota = 0;



if (nota >= 90){
    console.log("A - Excelente");
}

else if(nota >= 80 && nota <= 89){
    console.log("B - Muy bien");
}else if(nota >= 70 && nota <= 79){
    console.log("C - Bien");
}else if(nota >= 60 && nota <= 69){
    console.log("D - Suficiente");
}else if(nota < 60){
    console.log("F - Reprobado");
}else{
    console.log("Nota invalida");
}

// 1. Guardo los datos en cajas
// 2. Pruebo ingresarlos nuevamente pero ahora con condiciones
// 3. Veo los mensajes de alerta
// 4. Cumplo las condiciones
// 5. Logro acceder

const correoGuardado = "lpdaniel@gmail.com";
const contrasenaGuardada = "ikoon2026";

const correoIngresado = "lpdaniel@gmail.com";
const contrasenaIngresada = "ikoon2026";


if(contrasenaIngresada.length < 8){
    console.log("La contraseña debe tener al menos 8 caracteres")
} else if (correoIngresado !== correoGuardado){
    console.log("El correo no está registrado");
} else if (contrasenaIngresada !== contrasenaGuardada){
    console.log("Contraseña incorrecta")
}else {
    console.log("¡Bienvenido, Julio!")
}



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