const titulo = document.getElementById('titulo');

titulo.innerText = 'Você está na Matrix.';
titulo.style.color = '#fff'; 

const areaAgentes = document.getElementById('agentes');

const dadosAgentes = [
    { nome: 'Agente Smith', foto: 'https://img.freepik.com/vetores-gratis/graident-ai-robot-vectorart-em-ingles_78370-4114.jpg?semt=ais_hybrid&w=740&q=80' },
    { nome: 'Agente Jones', foto: 'https://static.vecteezy.com/ti/vetor-gratis/p1/7066943-cute-red-robot-vector-clipart-vetor.jpg' }
];

dadosAgentes.forEach(agente => {
    const novoCard = document.createElement('div');
    
    novoCard.className = 'card';
    
    novoCard.innerHTML = `
        <img src="${agente.foto}" alt="${agente.nome}">
        <p>${agente.nome}</p>
    `;
    
    areaAgentes.appendChild(novoCard);
});
titulo.innerText = 'Olá Neo';
document.querySelector('body').style.backgroundColor = '#0a0a0a';



