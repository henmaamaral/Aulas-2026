const mensagem = document.getElementById('mensagem-joyce');
console.log(mensagem)

mensagem.innerText += ' ESTOU AQUI';

mensagem.style.color = '#eab308'

const laboratorio = document.querySelector('#laboratorio-hawkins');
laboratorio.style.backgroundColor = 'rgba(20, 0, 0, 0.5)';

const membrosClube = document.querySelectorAll('.membro');
console.log(membrosClube)

membrosClube.forEach((membro) => {
    membro.innerText += ' (presente)';
    membro.style.color = '#818cf8';
});

const titi = document.getElementById('titulo')
titi.innerText = 'Portal Aberto!'

const membrinhos = document.getElementsByClassName('membro')
const membrozinhos = membrinhos.length
console.log(membrozinhos)

const primeiroMonstro = laboratorio.querySelector('.monstro').innerText
//alert(primeiroMonstro)

const todos = document.querySelectorAll('.membro')

todos.forEach((membrou) =>{
    console.log('Bem vindo:', membrou.innerText)
});