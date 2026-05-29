let forca = parseInt(prompt('Qual a força do navio inimigo? Escala de 1 a 10'))
let tripu = parseInt(prompt('Qual a qunatidade de tripulantes inimigos?'))
const mar = confirm('O mar está calmo?')

if((forca <8 && tripu <50) || mar === true){
 podemosVencer = true
    alert(`Nós vamos poder vencer`)
}else if(forca >=8 || mar === false){
   podemosVencer = false
    alert('Nós não iremos vencer, vamos embora')
}else{
    alert('Nós não iremos vencer, vamos embora')
}