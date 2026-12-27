// Parte A: predicciones, primeros ejercicios de ejemplo

const libro = {titulo: "El Principito", paginas: 96, leido: false};

console.log(libro.titulo); // El Principito
console.log(libro.autor); // undefined
console.log(typeof libro); // object
libro.leido = true;
libro.autor = "Saint-Exupéry";
console.log(libro.leido + " / " + libro.autor); // true / Saint-Exupéry


const biblioteca = [
    {titulo: "Cien años de soledad", paginas: 471},
    {titulo: "El Principito", paginas: 96}
];

console.log(biblioteca[1].titulo); // El Principito
console.log(biblioteca.length); // 2
console.log(biblioteca[0].paginas + biblioteca[1].paginas); // 567
console.log(biblioteca[2]); // undefined


// Parte B: funciones con objetos
// Base de datos para las funciones: 1 array con 4 objetos dentro
const estudiantes = [
    {nombre: "julio", nota: 97},
    {nombre: "fernando", nota: 98},
    {nombre: "penelope", nota: 40},
    {nombre: "maria", nota: 69},
];

// ¿Por qué no servía la función sumarLista de la clase 14 tal como estaba?
// Porque antes recibía un array de números sueltos ([84, 46...]), pero ahora cada elemento lista[i]
// es un objeto/ficha completo ({nombre, nota}). Si sumaba lista[i] directo sin entrar a .nota,
// JavaScript intentaba sumar un número con un objeto y devolvía texto concatenado o NaN.
// Por eso la renombré a sumarNotas(lista) y accedo a lista[i].nota.
//
// 1. Creo una función que recibe un array de estudiantes (lista)
// 2. Creo una variable acumuladora iniciada en 0
// 3. Uso un bucle "for" para recorrer cada posición del array
// 4. En cada vuelta, sumo la propiedad .nota del estudiante actual a la variable suma
// 5. Al terminar el bucle, devuelvo el total acumulado

function sumarNotas(lista) {
    let suma = 0;
    for(let i = 0; i < lista.length; i++){
        suma = suma + lista[i].nota;
    }
    return suma;
}

console.log(sumarNotas(estudiantes)); // 304


// 1. Creo la función promedioClase que recibe un array como parámetro
// 2. Valido si el array llega vacío; si es así, retorno 0 para evitar dividir entre 0
// 3. Guardo en una constante el total obtenido al llamar a la función sumarNotas (304)
// 4. Divido esa suma total entre la cantidad de estudiantes (304 / 4 = 76) y retorno el resultado

function promedioClase(lista){
    if(lista.length === 0){
        return 0;
    }
    const sumaTotal = sumarNotas(lista);
    return sumaTotal / lista.length;
}

console.log(promedioClase(estudiantes)); // 76
console.log(promedioClase([])); // 0 (prueba del return 0 con lista vacía)

// 1. Creo la función buscarEstudiante que recibe dos parámetros: el array y el nombre a buscar
// 2. Recorro el array elemento por elemento con un bucle "for"
// 3. Con una condición "if", comparo si la propiedad .nombre del objeto actual coincide con el nombre buscado
// 4. Si coincide, retorno el objeto completo y detengo la función
// 5. Si el bucle termina sin encontrar coincidencias, retorno null
function buscarEstudiante(lista, nombre){
    for(let i = 0; i < lista.length; i++){
        if(lista[i].nombre === nombre){
            return lista[i];
        }
    }
    return null;
}

console.log(buscarEstudiante(estudiantes, "maria")); // { nombre: 'maria', nota: 69 }
console.log(buscarEstudiante(estudiantes, "ana")); // null (prueba del return null cuando no existe)

// 1. Creo la función mejorEstudiante que recibe un array de objetos
// 2. Valido si el array está vacío; si lo está, retorno null
// 3. Guardo el primer objeto (posición 0) en una variable llamada "mejor" como récord inicial
// 4. Recorro el array con un "for" desde la posición 1 (porque la 0 ya está guardada)
// 5. Con un "if", comparo si la .nota del estudiante actual es mayor a la .nota de mi récord
// 6. Si es mayor, actualizo "mejor" con el objeto de esa posición (lista[i])
// 7. Al terminar todo el recorrido, retorno el objeto con la nota más alta
function mejorEstudiante(lista){
    if(lista.length === 0){
        return null;
    }

    let mejor = lista[0];

    for(let i = 1; i < lista.length; i++){
        if(lista[i].nota > mejor.nota){
            mejor = lista[i];
        }
    }
    return mejor;
}

console.log(mejorEstudiante(estudiantes)); // { nombre: 'fernando', nota: 98 }
console.log(mejorEstudiante([])); // null (prueba del return null con lista vacía)


// 1. Creo la función aprobados que recibe el array de estudiantes
// 2. Creo un array vacío constante (listaAprobados) para ir guardando a quienes pasen
// 3. Recorro toda la lista con un bucle "for" (si viene vacía, el bucle no da vueltas y devuelve [] solo)
// 4. Con un "if", verifico si la .nota es mayor o igual a 60; si cumple, agrego el objeto con .push()
// 5. Al finalizar el bucle, retorno el nuevo array con los estudiantes aprobados
function aprobados(lista){
    const listaAprobados = [];
    
    for(let i = 0; i < lista.length; i++){
        if(lista[i].nota >= 60){
            listaAprobados.push(lista[i]);
        }
    }
    return listaAprobados;
}

console.log(aprobados(estudiantes)); // Array con 3 objetos (julio, fernando, maria)
console.log(aprobados([])); // [] (prueba con lista vacía sin necesidad de if)