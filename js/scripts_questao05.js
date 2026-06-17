/// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')


let totalPessoas = 0
let somaSalarioMasculino = 0
let totalHomens = 0
let totalMulheresRenda1000a3000 = 0
let totalPessoasSalarioMaior2000 = 0


/// CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)
    let idade = parseInt(form_num.get('idade'))
    let sexo = form_num.get('sexo').toUpperCase()
    let renda = parseFloat(form_num.get('renda'))

   
    totalPessoas = totalPessoas + 1

    if (sexo === 'M') {
        somaSalarioMasculino = somaSalarioMasculino + renda
        totalHomens = totalHomens + 1
    }

    if (sexo === 'F') {
        if (renda >= 1000 && renda <= 3000) {
            totalMulheresRenda1000a3000 = totalMulheresRenda1000a3000 + 1
        }
    }

    if (renda >= 2000) {
        totalPessoasSalarioMaior2000 = totalPessoasSalarioMaior2000 + 1
    }

    let mediaSalarioM = 0
    if (totalHomens > 0) {
        mediaSalarioM = somaSalarioMasculino / totalHomens
    }

    let percentualSalario2000 = (totalPessoasSalarioMaior2000 / totalPessoas) * 100


    divResultado.innerHTML = `Total de pessoas: ${totalPessoas} | Média salarial M: R$ ${mediaSalarioM.toFixed(2)} | Mulheres de 1k a 3k: ${totalMulheresRenda1000a3000} | Percentual maior que 2k: ${percentualSalario2000.toFixed(2)}%`
    
    formDados.reset()
})