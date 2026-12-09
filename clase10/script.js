console.log(7 + 3); //10 
console.log("7" + 3); //73
console.log("Hola" + "mundo"); //Holamundo
console.log(typeof "true"); //String
console.log(typeof 3.5); //Number

let vidas = 3;
vidas = vidas - 1;
console.log(vidas); // 2




const nombre = "Julio Daniel Lachapelle";
const fecha = 2003;
const año_actual = 2026;

let edad = año_actual - fecha;

let estudiaSoftware = true;

console.log("Hola me llamo " + nombre + " y tengo " + edad + " años")
console.log(typeof edad);
console.log(typeof estudiaSoftware);


let contador = 0;

for (let i = 0; i <= 2; i++){
    contador = i;
    console.log(contador)
}

if (contador = 2){
    contador += 3;
}
console.log(contador)
