/// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

// CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    
    let contador = 0

    for (let i = 1; i <= 1000; i++) {
    if (i % 7 === 0) {
        contador++;
    }
        }


        
    divResultado.innerHTML = `Números entre 1 e 1000 que são divisíveis por 7: ${contador}.`
})