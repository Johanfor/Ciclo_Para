// algoritmo para hacer la tabla de multiplicar de un numero
function tabla(numero) {    
    let tabla = numero;
    for (let i = 1; i <= 10; i++) {
        console.log(tabla + ' * ' + i + ' = ' + (tabla * i));
    }
}
tabla(7);
