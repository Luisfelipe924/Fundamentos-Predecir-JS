const verificar = () => {
    if (true) {
        const a = 2;
        let b = 3;
        var c = 4;
    }
    console.log(c); // prediccion: 4 | Salida: 4
    console.log(a); // prediccion: ReferenceError | Salida: ReferenceError
    console.log(b); // prediccion: ReferenceError  | Salida: (No llega a ejecutarse por el error de a)
}
verificar();

// Explicacion:
// C usa var, Tiene alcanse de Funcion, asi que puede usarce en cualquier parte de la funcion Verificar.
// "a" y "b" usan const/let, Solo estan dentro del bloque donde se declarn "if".
// por eso c funciona, pero a y b dan ReferenceError.
