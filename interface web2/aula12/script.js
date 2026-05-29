const btnPortal = document.getElementById('btn-portal');
const loader = document.getElementById('loader');
const areaResultado = document.getElementById('resultado-api');
const areaResultado2 = document.getElementById('resultado-api2');
const areaResultado3 = document.getElementById('resultado-api3');
const areaResultado4 = document.getElementById('resultado-api4');
const areaResultado5 = document.getElementById('resultado-api');
const areaResultado6 = document.getElementById('resultado-api2');
const areaResultado7 = document.getElementById('resultado-api3');
const areaResultado8 = document.getElementById('resultado-api4');

btnPortal.addEventListener('click', async () => {

    areaResultado.innerHTML = "";
    areaResultado2.innerHTML = "2";
    areaResultado3.innerHTML = "3";
    areaResultado4.innerHTML = "4";
    areaResultado5.innerHTML = "5";
    areaResultado6.innerHTML = "6";
    areaResultado7.innerHTML = "7";
    areaResultado8.innerHTML = "8";
    loader.classList.remove('hidden');

    try {
        const idAleatorio = Math.floor(Math.random() * 826) + 1;

        const resposta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);

        const dados = await resposta.json();

        loader.classList.add('hidden');

        areaResultado.innerHTML = `
            <div class="char-card">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>    
            </div>  
        `;
    } catch (erro) {
        loader.classList.add('hidden');
        areaResultado.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }
    try {
        const idAleatorio2 = Math.floor(Math.random() * 826) + 1;

        const resposta2 = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio2}`);

        const dados = await resposta2.json();

        loader.classList.add('hidden');

        areaResultado2.innerHTML = `
            <div class="char-card2">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>    
            </div>  
        `;
    } catch (erro) {
        loader.classList.add('hidden');
        areaResultado2.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }
    try {
        const idAleatorio3 = Math.floor(Math.random() * 826) + 1;

        const resposta3 = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio3}`);

        const dados = await resposta3.json();

        loader.classList.add('hidden');

        areaResultado3.innerHTML = `
            <div class="char-card3">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>    
            </div>  
        `;
    } catch (erro) {
        loader.classList.add('hidden');
        areaResultado3.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }
    try {
        const idAleatorio4 = Math.floor(Math.random() * 826) + 1;

        const resposta4 = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio4}`);

        const dados = await resposta4.json();

        loader.classList.add('hidden');

        areaResultado4.innerHTML = `
            <div class="char-card4">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>    
            </div>  
        `;
    } catch (erro) {
        loader.classList.add('hidden');
        areaResultado4.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }    
    try {
        const idAleatorio = Math.floor(Math.random() * 826) + 1;

        const resposta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);

        const dados = await resposta.json();

        loader.classList.add('hidden');

        areaResultado5.innerHTML = `
            <div class="char-card5">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>    
            </div>  
        `;
    } catch (erro) {
        loader.classList.add('hidden');
        areaResultado5.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }
    try {
        const idAleatorio2 = Math.floor(Math.random() * 826) + 1;

        const resposta2 = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio2}`);

        const dados = await resposta2.json();

        loader.classList.add('hidden');

        areaResultado6.innerHTML = `
            <div class="char-card6">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>    
            </div>  
        `;
    } catch (erro) {
        loader.classList.add('hidden');
        areaResultado6.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }
    try {
        const idAleatorio3 = Math.floor(Math.random() * 826) + 1;

        const resposta3 = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio3}`);

        const dados = await resposta3.json();

        loader.classList.add('hidden');

        areaResultado7.innerHTML = `
            <div class="char-card7">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>    
            </div>  
        `;
    } catch (erro) {
        loader.classList.add('hidden');
        areaResultado7.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }
    try {
        const idAleatorio4 = Math.floor(Math.random() * 826) + 1;

        const resposta4 = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio4}`);

        const dados = await resposta4.json();

        loader.classList.add('hidden');

        areaResultado8.innerHTML = `
            <div class="char-card8">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>    
            </div>  
        `;
    } catch (erro) {
        loader.classList.add('hidden');
        areaResultado8.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }    
});