/// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')


// CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    
    let divisores = ""
    let numero = parseInt(form_num.get('numero'))

    for (let i = 1; i <= numero; i++) {
    if (numero % i === 0) {
        divisores += i + ", "
    }
        }


        
    divResultado.innerHTML = `O número ${numero} possui ${divisores} divisores.`
})