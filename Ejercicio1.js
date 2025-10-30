const info = {
    personal: {
        nombre: 'carlos',
        apellido: 'vega',
        detalles: {
            edad: 30,
            ocupacion: 'Ingeniero'
        }
    }

};

const { personal:{ detalles:{eda, salario } } } = info;
console.log(edad);
console.log(salario);

// Explicacion:
// edad; existe dentro de detalles con valor 30.
// Salario: No existe  en el objeto detalles, por eso devuelve undefined





