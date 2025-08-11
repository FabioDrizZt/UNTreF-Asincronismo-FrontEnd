console.log('Iniciando setTimeout');

setTimeout(() => console.log('Esto se ejecutara en 3 segundos'), 3000)
setTimeout(function() {
  console.log('Esto se ejecutara en 3 segundos')
}, 3000)

console.log('Terminando setTimeout');

