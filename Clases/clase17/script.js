// Parte A: Predicciones
/*
const numeros = [3, 8, 12, 5];

numeros.forEach(n => console.log(n * 2)); //6, 16, 24, 10

const r = numeros.forEach(n => n * 2);

// El resultado es undefined debido a que forEach tira el resultado a la basura al realizar el calculo y no devuelve nada como valor
console.log(r); // r{6, 16, 24, 10} X -> undefined


console.log(numeros.map(n => n * 2)); // [6, 16, 24, 10]
console.log(numeros.filter(n => n > 6)); // [8, 12]
console.log(numeros.find(n => n > 6)); // 8
console.log(numeros.find(n => n > 100)); // undefined
console.log(numeros.filter(n => n > 100)); // []

// En este caso map hace un recorrido y como debe de devolver un arrays del tamaño entonces devuelve undefined porque estoy indicandole una funcion que aunque hace los calculos no retorna nada,
// Por ende los valores del arrays nuevo son undefined
console.log(numeros.map(n => { n * 2 })); // numeros {3, 8, 12, 5}
                                          // numeros {6, 16, 24, 10} X -> [undefined, undefined, undefined, undefined]

// En este caso es debido a que ninguno de los ejemplos o funciones que ejecutamos alteraban la const del inicio simplemente veian o devolvian algo nuevo que no alteraba la variable
console.log(numeros); // [6, 16, 24, 10, undefined] X -> [3, 8, 12, 5]

*/

// Parte B: Reescribe tu clase 15 con metodos
// Primero utilizamos nuestra base de datos / arreglo con objetos
const estudiantes = [
    {nombre: "julio", nota: 97},
    {nombre: "fernando", nota: 98},
    {nombre: "penelope", nota: 40},
    {nombre: "maria", nota: 69}
];

// Aplicamos el metodo forEach sobre el arreglo estudiantes y le pasamos un callback que recibe cada estudiante (e) para imprimirlo en consola en formato "nombre: nota"
estudiantes.forEach((e) => console.log(e.nombre + ": " + e.nota));

// Aplicamos el metodo map sobre el arreglo estudiantes y le pasamos un callback que extrae la propiedad nombre de cada estudiante para guardarlos en un nuevo arreglo llamado nombres
// Luego lo llamamos a imprimir en consola
const nombres = estudiantes.map((e) => e.nombre);
console.log(nombres);

// Creamos una constante que se llama aprobados que dentro guardara el valor del metodo filter realizado sobre el arreglo estudiantes donde la propiedad del objeto nota, si es mayor o igual a 70 entonces se guarde
// Luego llamaremos a consola para ver el resultado de los aprobados
// Este me tomo 2 lineas mientras que el de mi clase 15 me tomo alrededor de 7 lineas mas o menos
const aprobados = estudiantes.filter((e) => e.nota >= 70);
console.log(aprobados);

// Primero creamos la funcion buscarEstudiante
// Dentro de la funcion creamos una variable que guarda el resultado del metodo find aplicado sobre el arreglo estudiantes si la propiedad nombre coincide con el parametro recibido
// Como find devuelve undefined cuando no encuentra nada (y undefined es falsy), usamos || null para convertirlo a null en ese caso
// Si existe, devuelve el objeto del estudiante
function buscarEstudiante(nombre){
    const buscador = estudiantes.find((e) => e.nombre === nombre) || null;
    return buscador;
}

console.log(buscarEstudiante("julio")); // {nombre: "julio", nota: 97}
console.log(buscarEstudiante("ambar")); // null
console.log(buscarEstudiante("Julio")); // null debido a la sensibilidad de la busqueda, podriamos usar toLowerCase

// Creamos una variable que guarda el resultado de encadenar filter y map sobre el arreglo estudiantes, donde filter devuelve un arreglo de los aprobados y luego permite que map cree un nuevo arreglo unicamente con el nombre de estos
const nombresAprobados = estudiantes.filter((e) => e.nota >= 70).map((e) => e.nombre);
console.log(nombresAprobados);

/*
Prueba de escritorio:
Arreglo inicial (estudiantes): 4 objetos (julio: 97, fernando: 98, penelope: 40, maria: 69).

Salida de .filter((e) => e.nota >= 70): [{ nombre: "julio", nota: 97 }, { nombre: "fernando", nota: 98 }] (se quedan 2 objetos; penelope y maria salen porque tienen menos de 70).

Salida de .map((e) => e.nombre): ["julio", "fernando"] (misma longitud que el resultado del filter, pero ya convertido a un arreglo de strings).
*/

// Reto .some(): aplicamos .some() sobre lista y le pasamos un callback que revisa si algún elemento es igual a valor.
// Devuelve un booleano (true o false), nunca el elemento.
const usuarios = ["lpdaniel", "ikoonclow", "julio.lachapelle", "pagina2"];

function existe(lista, valor){
    return lista.some((e) => e === valor);
}

console.log(existe(usuarios, "lpdaniel"));// true
console.log(existe(usuarios, "ambar"));// false
console.log(existe([], "ambar"));// false

// Explicación .some(): devuelve true o false; nunca devuelve un elemento del arreglo.
// En el caso de .find(): no siempre devuelve un objeto; devuelve el elemento tal cual esté en el arreglo
// (si el arreglo es de strings, devuelve un string; si es de objetos, devuelve el objeto) y si no hay
// coincidencia, devuelve undefined (por eso en buscarUsuario tuve que usar || null).