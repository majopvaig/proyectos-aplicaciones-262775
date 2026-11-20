console.log("Sección de Funciones");

// función declarada
function saludar(nombre="Invitado", edad=0){
    return "Hola: " + nombre + ", Edad: " + edad;
}

console.log(saludar("Maria", 20));
console.log(saludar());

// función anónima
let suma = function(num1, num2){
    return num1+num2;
}
console.log("Resultado suma: " + suma(1, 66));

// función flecha
let resta = (num1, num2) => { return num1 - num2; }

console.log("Resultado resta: " + resta(5,1));

// función  auto-invocada
(async function() {
    console.log("Hola! desde función auto-invocada :D!");
})();

console.log("Arreglos Dinámicos")

let numeros = [1, 2, 3];
console.log("Arreglo Inicial: ", numeros);

numeros.push(4);
console.log("Arreglo después del push: ", numeros);

let ultimo = numeros.pop();
console.log("Arreglo después del pop: ", numeros);

let primero = numeros.shift();
console.log("Arreglo después del shift: ", numeros);

console.log("Objetos")

const persona = {
    nombre: "Maria",
    edad: 20,
    carrera: "Ing. en Software",
    otps: [asheiji, satosugu]
};
console.log("Nombre: ", persona.nombre);
persona.nombre = "Jose";
console.log("Nombre modificado: ", persona.nombre);