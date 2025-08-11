let x = 0
const intervalId = setInterval(() => {
  console.log(`Paso ${++x} segundos`)  
 /*  if (x === 10) {
    clearInterval(intervalId)
  } */
}, 1000);

setTimeout(() => {
  clearInterval(intervalId)
}, 10000);