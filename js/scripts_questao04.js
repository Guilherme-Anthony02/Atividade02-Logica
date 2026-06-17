const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

let total = 0
let menor18 = 0
let maior65 = 0
let entre18e65 = 0
let masc = 0
let fem = 0

formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)
    let idade = parseInt(form_num.get('idade'))
    let sexo = form_num.get('sexo')

    total++ 

    if (idade < 18) {
        menor18++
    } else if (idade > 65) {
        maior65++
    } else {
        entre18e65++
    }

    if (sexo === 'M') {
        masc++
    } else if (sexo === 'F') {
        fem++
    }

    formDados.reset() // limpa os campos

    divResultado.innerHTML = `
        Pessoas digitadas: ${total} de 20<br>
        Menores de 18: ${menor18}<br>
        Maiores de 65: ${maior65}<br>
        Entre 18 e 65: ${entre18e65}<br>
        Masculino: ${masc} | Feminino: ${fem}
    `

    if (total >= 20) {
        divResultado.innerHTML += '<br><b>Limite de 20 pessoas atingido!</b>'
        formDados.querySelector('button').disabled = true
    }
})