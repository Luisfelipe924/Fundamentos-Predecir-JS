for (let i =0; i < 3; i++) {
    for (let i = 0; i < 2; i++) {
        console.log(i);
    }
}

// Prediccion: Se imprimen 0 y 1 en cada iteracion del bucle externo.
// Resultadi real: Efectivamente imprime:
// 0
// 1
// 0
// 1
// 0
// 1
// Explicacion: Puede parecer confuso por que los buqles usan la misma variable "i. 
// Pero como ambos estan declarados con "let", cada "i" es independiente.