let tecnologias = ["Python", "Java", "JavaScript"];
//Agregar un nuevo elemento
tecnologias.push("Rust")
//Agregar un elemento en una posicion especifica
tecnologias.splice(1, 0, "C#");
//Eliminar el ultimo
let eliminado = tecnologias.pop();
//Ordenar alfabeticament
tecnologias.sort();
console.log(tecnologias);
