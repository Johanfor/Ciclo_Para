let nombre = 'Augusto Constantino de Perpetuo Socorro';
let contadorA = 0;

for (let i = 0; i < nombre.length; i++) {
  if (nombre[i].toLowerCase() === 'a') {
    contadorA++;
  }
}

console.log('La cantidad de letras A es: ' + contadorA);