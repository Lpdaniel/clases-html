console.log(7 + 3); //10 
console.log("7" + 3); //73
console.log("Hola" + "mundo"); //Holamundo
console.log(typeof "true"); //String
console.log(typeof 3.5); //Number

let vidas = 3;
vidas = vidas - 1;
console.log(vidas); // 2


//PARTE B: mi ficha
// 1. Guardar mi nombre
// 2. Guardar mi año de nacimiento
// 3. Guardar el año actual
// 4. Calcular edad restando mi año de nacimiento con el año actual
// 5. Guardar si soy estudiante de Software
// 6. Mostrar mi nombre y mi edad
// 7. Mostrar el tipo de cada variable
// 8. Cambiar el valor de la caja contador sin hacerlo manual

const nombre = "Julio Daniel Lachapelle";
const fechaNacimiento = 20030708;
const fechaActual = 20261209;

const edad = Math.floor((fechaActual - fechaNacimiento) / 10000);

const estudiaSoftware = true;

console.log("Hola me llamo " + nombre + " y tengo " + edad + " años");
console.log(typeof edad);
console.log(typeof estudiaSoftware);
console.log(typeof nombre);
console.log(typeof fechaNacimiento);
console.log(typeof fechaActual);

let contador = 0;

for (let i = 1; i <= 2; i++){
    contador = i;
    console.log(contador);
}

if (contador === 2){
    contador += 3;
}
console.log(contador);


let segContador = 0;
segContador = segContador + 1;
console.log(segContador); // 1
segContador = segContador + 1;
console.log(segContador); // 2
segContador = segContador + 3;
console.log(segContador); // 5


