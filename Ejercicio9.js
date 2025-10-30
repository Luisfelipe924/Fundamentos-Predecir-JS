const demostracion = () => {
    var nombre = 'Ana';
    let edad = 25;
    if (true) {
        var nombre = 'Luis';
        let edad = 30;
    }
    console.log(nombre);
    console,log(edad);
}
demostracion();

// resultado:
// Luis 
// 25

// Explicacion: 
// "var" ignora el alcanse del bloque y siempre se "sube" al nivel de la funcion.
// por eso "luis" remplaza "ana".
// "let" si respeta el bloque. La varible edad = 30 solo esta dentro del "if".
// Al salir de ese bloque. la variable activa sigue siendo edad = 25.

