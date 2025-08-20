// algoritmo para hacer la tabla de multiplicar de un numero que sea del 1 al 10
function tabla(numero) {
    
    for (let i = 1; i <= numero; i++) {

        console.log('Esta es la tabla del'+ ' ' + i);
        console.log('-------------------');

        for (let j = 1; j <= 10; j++) {
            console.log(i + ' * ' + j + ' = ' + (i * j));
        }
    }
}
tabla(7);