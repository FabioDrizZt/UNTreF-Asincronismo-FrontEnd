const dividirNumeros = (numero1, numero2) => {
  try {
    if (numero2 === 0) {
      throw new Error('No se puede dividir por cero')
    }
    return numero1 / numero2
  } catch (error) {
    return error.message
  } finally {
    console.log('La operacion de division finalizo') 
  }
}

console.log(dividirNumeros(10, 2))
console.log(dividirNumeros(10, 0))