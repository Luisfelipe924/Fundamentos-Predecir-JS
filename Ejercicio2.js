const objetoA = { a: 1, b: 2, c: 3};
const objetoB = { b: 4, c: 5, d: 6};
const resultado = { ...objetoA, ...objeto8};
console.log(resultado);
// Prediccion: {a: 1, b: 4, c 5, d 6}
// salida: {a: 1 b: 4 c 5, d 6 }

// Expliccion:
// Se copian laspropiedades de objetoA.
// Luego se copian las de objetoB, Sobrescribiendo las que tienen el mismo nombre. 
// Recordando que siempre se da prioridad al ultimo objeto.
// Resultado final: a=1, b=4, c=5, d=6.