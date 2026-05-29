const pokedexPreview= document.getElementById('live-pokedex-preview')
const cintoPreview= document.getElementById('live-cinto-preview')
const arenaPreview= document.getElementById('live-cinto-preview')
const btnFugir= document.getElementById('btn-fugir')
console.log(pokedexPreview)
console.log(cintoPreview)
console.log(arenaPreview)
console.log(btnFugir)


const pokemonData = [
    { nome: 'Bulbasaur', tipo: 'Planta / Veneno', img: '1', cor: 'bg-green-100 border-green-300'},
    { nome: 'Charmander', tipo: 'Fogo', img: '4', cor: 'bg-red-100 border-red-300'},
    { nome: 'Squirtle', tipo: 'Agua', img: '7', cor: 'bg-blue-100 border-blue-300'},

    { nome: 'Metapod', tipo: 'Bug', img: '7', cor: 'bg-green-100 border-green-300'},
    { nome: 'Wartoltle', tipo: 'Agua', img: '7', cor: 'bg-blue-100 border-blue-300'},
    { nome: 'Ratata', tipo: 'Normal', img: '7', cor: 'bg-gray-100 border-gray-300'},
];

pokemonData.forEach((pkmn) => {
    const card = document.createElement('div');
    card.className = `flex cursor-pointer flex-col items-center rounded-xl border 
    p-4 shadow-sm transition-transform hover:-translate-y-1 ${pkmn.cor}`;
    card.innerHTML = `<img src"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemons/${pkmn.img}.png" alt="${pkmn.nome}" class="h-24 w-24 drop-shadow-md" >

    <h3 class="mt-2 text-lg font-bold text-slate-800">${pkmn.nome}</h3>

    <span class="text-xs font-bold uppercase tracking-wider text-slate-600 opacity-80">${pkmn.tipo}</span> 
    `;
    pokedexPreview.appendChild(card);
}
);                                                      