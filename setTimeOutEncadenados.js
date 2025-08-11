console.log('Inicio del temporizador')

// 1s + 2s + 3s = 6s
/* setTimeout(() => {
  console.log('Primera tarea con 1 segundo de demora')
  setTimeout(() => {
    console.log('Segunda tarea con 2 segundo de demora')
    setTimeout(() => {
      console.log('Segunda tarea con 3 segundo de demora')
    }, 3000);
  }, 2000);
}, 1000); */

// MAX(1s,2s,3s) = 3s
setTimeout(() => {
  console.log('Primera tarea con 1 segundo de demora')
}, 1000);

setTimeout(() => {
  console.log('Segunda tarea con 2 segundo de demora')
}, 2000);

setTimeout(() => {
  console.log('Segunda tarea con 3 segundo de demora')
}, 3000);