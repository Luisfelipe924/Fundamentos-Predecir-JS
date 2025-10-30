const numeros1 = [1, 2, 3];
const numeros2 = [3, 4, 5];
const combinados = [...numeros1,  ...numeros2];
console,log(combinados);


//prediccion: [ 1, 2, 3, 4, 5]
// Resultado real: [ 1, 2, 3, 4, 5]
// Explicacion:El operador spread no elimina duplicados.
// Simplemente copia todos los valores en orden. 