/* fetch('https://apis.datos.gob.ar/georef/api/provincias')
  .then(response => response.json())
  .then(data => {
    console.log(data)
  }).catch(error => {
    console.log('Error: ', error.message)
  }).finally(() => {
    console.log('Fetch Finalizado')
  }) */

async function traerDatosAPI(url) {
  try {
    const response = await fetch(url)
    const data = await response.json()
    console.log(data)
  } catch (error) {
    console.log('Error: ', error.message)
  } finally {
    console.log('Fetch Finalizado')
  }
}

const url = 'https://apis.datosasd.gob.ar/georef/api/provincias'

traerDatosAPI(url) 

console.log('Se ejecuta antes de traerDatosAPI')