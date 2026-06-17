/// PEGANDO ELEMENTOS DO DOM
const inpuIdade = document.querySelector('#idade')
const inputPeso = document.querySelector('#peso')
const btnVerifica = document.querySelector('#btn-verifica')
const divResultado = document.querySelector('#div-resultado')

let cont12 = 0
let contPode = 0
let contNaoPode = 0

btnVerifica.addEventListener('click', (evt) => {
    let idade = number(inpuIdade.value)
    let peso = number(inputPeso.value)

    if ((idade >= 18) && (idade <= 60) && (peso > 50)) {
        contPode++
    } else {
        contNaoPode++
    }

    cont12++

    if (cont12 == 3) {
        inpuIdade.setAttribute('disabled', 'disabled')
        inputPeso.setAttribute('disabled', 'disabled')

        divResultado.innerHTML = `Pessoas que podem doar ${contPode} <br> Pessoas que não podem doar ${contNaoPode} `
    }

    inpuIdade.value = ''
    inputPeso.value = ''
})
