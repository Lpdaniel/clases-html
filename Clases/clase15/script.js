const libro = {titulo: "El Principito", paginas: 96, leido: false};

console.log(libro.titulo); //El Principito
console.log(libro.autor); //undefined
console.log(typeof libro); //object
libro.leido = true;
libro.autor = "Saint-Exupéry";
console.log(libro.leido + " / " + libro.autor); //true / Saint-Exupéry


const biblioteca = [
    {titulo: "Cien años de soledad", paginas: 471},
    {titulo: "El Principito", paginas: 96}
];

console.log(biblioteca[1].titulo); //El Principito
console.log(biblioteca.length); //2
console.log(biblioteca[0].paginas + biblioteca[1].paginas);//567
console.log(biblioteca[2]); //undefined