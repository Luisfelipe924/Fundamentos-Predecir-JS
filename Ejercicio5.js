const original = [1, 2, 3];
const nuevo = original.concat(4);
console.log(original);
console.log(nuevo);
// [1, 2, 3]
// [1, 2, 3, 4]

// Explicacion;
// concat() no altera el arreglo original, crea uno nuevo.
// original se mantiene igual y nuevo es una copia con el 4 ñadido.

