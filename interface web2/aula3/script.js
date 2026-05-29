let nome = prompt('Qual o nome do personagem?')
let planeta = prompt('Qual o nome do planeta?')
const vilao = confirm('Você é um Vilão?')
if(vilao){
    alert(`ALERTA VERMELHO!! 
    "${nome} do planeta ${planeta} é uma ameaça!"`)
}else{
    alert(`"Relatório: ${nome} do planeta ${planeta} é um aliado potencial."`)
}
