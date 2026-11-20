console.log("Hello, World!")

let x2 = "Ana";
console.log("Valor inicial de x2: ", x2, ", Tipo: ", typeof x2);

x2 = 7;
console.log("Valor inicial de x2: ", x2, ", Tipo: ", typeof x2);

const constante = 10;
console.log("Valor constante: ", constante);

// no ejecutar esta línea xq como a una const no le puedes cambiar el valor, dará error y romperá el sistema
constante = 167;

console.log("Operadores Lógicos: ", );

/**
 *  JavaScript: cualquier valor puede ser verdadero (Truthy)
 *      - luego buscas cuales valores son verdadero pero según yo es todo lo q no sea falsy
 *  Hay valores que son Falsy (falsos):
 *      - false
 *      - 0 (cero)
 *      - "" o " "
 *      - null
 *      - undefined
 *      - NaN (Not a Number)
 */

let variableBool = false;
if(variableBool){
    console.log("1. Entra en el bloque si/true");
} else {
    console.log("2. Entra en el bloque false");
}

let mensaje = "Hola";
if(mensaje){
    console.log("3. Entra al bloque si/true");
} else {
    console.log("4. Entra al bloque false");
}

let numero6 = 6;
let string6 = "6";

console.log("Comparación débil (6 == '6')", numero6==string6);

console.log("Comparación fuerte (6 === '6')", numero6===string6);