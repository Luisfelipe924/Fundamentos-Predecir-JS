const datos = object.freeze({ nombre:'Luis', edd: 29 });
datos.edad = 30;
console.log(datos.edad);
// Prediccion: 29 | Salida: 29


// Explicacion:
// object.freeze () Congela el objeto para que no se puedan modificar;
// Añadir o eliminar propiedades.
// Por eso, aunque intentemos cambiar "edad" a 30, el valor sigue sinedo 29.

