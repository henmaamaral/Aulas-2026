
let n1 = Number(prompt('Digite o primeiro número'))
let operacao = prompt('Digite a operação (+, -, *, /)')
let n2 = Number(prompt('Digite o segundo número'))

if(operacao === '+') {somar(n1, n2)}
else if (operacao === '-') {subtrair(n1, n2)}
else if (operacao === '*') {multiplicar(n1, n2)}
else if (operacao === '/') {dividir(n1, n2)}
else {alert('Operação inválida!')}

function somar(a, b){
    let resultado = (a + b)
    alert('Resultado: '+ resultado)
}
function subtrair(a, b){
    let resultado = (a - b)
    alert('Resultado: '+ resultado)
}
function multiplicar(a, b){
    let resultado = (a * b)
    alert('Resultado: '+ resultado)
}
function dividir(a, b){
    let resultado = (a / b)
    alert('Resultado: '+ resultado)
}