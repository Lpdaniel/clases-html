// Ejemplo 1

/*
const  frutas = ["manzana", "pera", "uva"];

console.log(frutas[0]);
console.log(frutas[1]);
console.log(frutas[2]);

frutas[1] = "mangos";
console.log(frutas);

console.log(frutas.length); // Cuenta la cantidades de opciones
console.log(frutas[frutas.length - 1]); // el ultimo indice siempre es uno menos que la cantidad

frutas.push("kiwi"); // Anade al final
console.log(frutas); // quita el ultimo
frutas.pop();
console.log(frutas);

// Pero que non era const? Como puede cambiar?
// Const significa que la variable siempre apunta a la misma estanteria. No puedes
// cambiarla por otra estanteria, pero si puedes cambiar lo que hay en los huecos.

// const fruta = ["manzana"];
// fruta.push("pera");
// fruta = ["otra", "lista"]; // Error: cambiar la estanteria entera

const notas = [102, 100, 155];

for (let i = 0; i < notas.length; i++){
    console.log("posicion " + i + ": " + notas[i]);
}

// Patron 1: Acumular (Sumar todo)

let total = 0;

for (let i = 0; i < notas.length; i++){
    total = total + notas[i];
    
}

console.log(total);

// Patron 2: Contar (cuantos cumplen algo)

let aprobados = 0;

for (let i = 0; i < notas.length; i++){
    if(notas[i] >= 60);
        aprobados++;
    }
}

console.log(aprobados);

// Patron 3: Buscar (esta o no esta?)

function existe(lista, valorBuscado){
    for(let i = 0; i < lista.length; i++){
        if(lista[i] === valorBuscado){
            
            return true;
            
        }
    }
    return false;
}

frutas.push("piña");

console.log(existe(frutas,"piña"));

// Patron 4: El mayor (el "record")

let mayor = notas[0];

for (let i = 1; i < notas.length; i++){
    if(notas[i] > mayor){
        mayor = notas[i];
        
    }
}

console.log(mayor);
*/

// Plan A: predecir

const colores = ["rojo", "verde", "azul", "negro"];

console.log(colores[1]); // resultado: verde
console.log(colores.length); // resultado: 4
console.log(colores[colores.length]); // undefined
console.log(colores[colores.length - 1]); // resultado: negro
colores.push("blanco");
console.log(colores.length); // resultado: 5
colores[0] = "amarillo";
console.log(colores[0] + " y " + colores[4]); // resultado amarillo y blanco

let suma = 0;

/* Prueba de escritorio para nums = [3, 7, 2] (length = 3):
   - Inicio: suma = 0
   - i = 0 (0 < 3): nums[0] = 3 -> suma = 0 + 3 = 3
   - i = 1 (1 < 3): nums[1] = 7 -> suma = 3 + 7 = 10
   - i = 2 (2 < 3): nums[2] = 2 -> suma = 10 + 2 = 12
   - i = 3 (3 < 3 es false): sale del bucle, suma final = 12 */

const nums = [3, 7, 2];
for(let i = 0; i < nums.length; i++){
    suma = suma + nums[i];
}

console.log(suma); // Resultado: como el console.log se encuentra fuera mostrara el resultado total: 12
/*

// Plan B: funciones con listas


// Cada funcion recibira un array como parametor y devolvera con return con su pseudocodigo encima y al menos 3 casos de prueba.

// Funcion: sumarLista(numeros)
// Crear una funcion que reciba arrays como parametro
// Crear una caja vacia con el valor 0
// Crear un for que recorra todas las posiciones del array recibido
// ir sumando cada posicion recorrida en la caja vacia de antes
*/
function sumarLista(numeros){
    let suma = 0;
    for(let i = 0; i < numeros.length; i++){
        suma = suma + numeros[i];
    }
    return suma;
}

console.log(sumarLista([10, 20, 30])); // Resultado: 60
console.log(sumarLista([-5, 10, -2])); // Resultado: 3
console.log(sumarLista([])); // Resultado: 0

// Funcion: promedio(numeros)
// Crear una funcion promedios (numeros) que reciba arrays como parametro
// Con la condicion de que cuando la cantidad de indices sea igual a 0 entonces retorne 0
// Luego dentro de esa misma funcion, declaro una variable const que va a ser igual a la funcion anterior sumarLista
// Y eso va a retornar variable const / entre la cantidad de indices del array
// Luego coloco las pruebas
// promedio([]) devolvia NaN porque sumarLista([]) da 0 y
// numeros.length es 0, produciendo la operacion 0 / 0 (division indefinida).
// Con el if (numeros.length === 0) se corta a tiempo y se devuelve 0.

function promedio(numeros){
    if(numeros.length === 0){
        return 0;
    }
    const sumaTotal = sumarLista(numeros);
    return sumaTotal / numeros.length;
}

console.log(promedio([80, 90, 100])); // 90
console.log(promedio([50, 60])); // 55
console.log(promedio([])); // 0

// Funcion: contarAprobados(notas)
// Crear una funcion que reciba como para parametro array
// La funcion validara que el para metro a introducir no tenga nada y va a retornar un mensaje de que no hay notas que evaluar
// Si el parametro recibido tiene posiciones/indices entonces procedemos con lo siguiente
// Creamos una variable/caja vacia con 0 dentro
// Realizamos un for para recorrer todo el arrays recibido y indicamos que mientras el array en la posicion la variable declarada en el for sea >= de 60
// entonces se le va a sumar 1 a la caja vacia creada fuera del for
// Luego colocamos un return indicando la cantidad de aprobados

function contarAprobados(notas){
    // if(notas.length === 0){
    //     return "No hay notas que evaluar";
    // }
    let contar = 0;
    for(let i = 0; i < notas.length; i++){
        if(notas[i] >= 60){
            contar++;
        }
    }
    return contar;
}
console.log("Estas son las cantidades de aprobado: " + contarAprobados([85, 59, 60, 50, 75]));
console.log("Estas son las cantidades de aprobado: " + contarAprobados([-5, 50, 40, 85]));
console.log("Estas son las cantidades de aprobado: " + contarAprobados([]));

// Funcion: mayorDeLista(numeros)
// Creo la funcion llamada mayorDeLista(numeros) que reciba como parametro un array
// le pongo la condicion de que el array recibido no puede ser 0
// luego creo una caja la cual va a contener la primera posicion del array
// luego creo un for que va a recorrer todo el array, empezando por 1, empieza por 1 porque ya la caja vacia tiene el valor 0
// Luego dentor creamos la condicion de que si el array en la posicion de la variable i es mayor a la variable myr entonces
// myr parasara a ser el valor del array en la posicion de i, asi hasta recorrer todo el array y dejar en myr el numero mayor

function mayorDeLista(numeros) {
    // if (numeros.length === 0){
    //     return "No existe ningun numero que se pueda comparar";
    // }
    let myr = numeros[0];
    for(let i = 1; i < numeros.length; i++){
        if(numeros[i] > myr){
            myr = numeros[i];
        }
    }
    return myr;
}

console.log("El numero mayor es: " + mayorDeLista([20,40,15,50,60,45,70]));
console.log("El numero mayor es: " + mayorDeLista([-5, -2, -9]));
console.log("El numero mayor es: " + mayorDeLista([7]));

// Funcion: existe(lista, valor)
// Creo una pequeña variable donde guardare los datos de prueba
// Creo la funcion existe, que recibe un arrays y el valor a buscar dentro de este
// Dentro de la funcion creo un for para recorrer todo el array
// Con la condicion dentro de que si en la posicion i dentro del array es igual al valor(en este caso el valor que buscamos)
// Entonces la funcion devuelve true
// Si terminó de recorrer todo sin encontrarlo, devuelve false

const usuarios = ["lpdaniel", "ikoonclow", "julio.lachapelle", "pagina2"];

function existe(lista, valor) {
    for(let i = 0; i < lista.length; i++){
        if(lista[i] === valor){
            return true;
        }
        
    }
    return false;
}

console.log(existe(usuarios,"ikoonclow"));
console.log(existe(usuarios,"lpdanie"));
console.log(existe([], "lpdaniel"));

// creamos la funcion invertir que va llevar como parametro lista, la cual va a ser un arrays
// Creamos dos validaciones para evitar que la lista venga con un solo valor y evitar que la lista venga vacia indicando un mensaje que esta no puede ser 1 o no puede estar vacia ya que no sera posible invertirla
// Dentro de la funcion creamos una caja que va a llevar la nueva lista que va a ser la invertida
// luego creamos una estructura for que va a recorrer el arrays recibido de manera inversa diciendo que i es igual a la cantidad de indices del arrays recibido menos 1
// Y la condicion sera que mientas i sea mayor o igual o 0 entonces le quite 1
// entonces dentro del for para capturar ese recorrido vamos haciendo push en la nueva lista segun las posiciones que vaya recorriendo i
// y al final entonces retorna la nueva lista con los valores invertidos

function invertir(lista){
    // if(lista.length === 1){
    //     return "La cantidad de valores debe de ser mas de 1 para poder ser invertido";
    // }
    // if(lista.length <= 0){
    //     return "La lista no puede estar vacia";
    // }
    const nuevaLista = [];
    for(let i = lista.length -1; i >= 0; i--){
        nuevaLista.push(lista[i]);
    }

    return nuevaLista;
}

console.log(invertir([1,2,3,4,5,6,7,8,9,10]));
console.log(invertir(["a"]));
console.log(invertir([]));


