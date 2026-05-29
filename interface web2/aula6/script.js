aliancaRebelde = ['Luke Skywalker', 'Léria Organa', 'Han Solo'];
console.log('Esquadrão inicial:', aliancaRebelde);
console.log('Esquadrão inicial:', aliancaRebelde[0]);
aliancaRebelde.push('Chewbacca');
console.log('Reforços chegaram', aliancaRebelde);
aliancaRebelde.unshift('Lando Calrissian');
console.log('Um velho amigo se juntou à causa:', aliancaRebelde);
aliancaRebelde.pop();
console.log('Chewie foi consertar a Falcon...'), aliancaRebelde;
aliancaRebelde.shift();
console.log('Lando foi cuidar de Bespin...', aliancaRebelde);
const millenniumFalcon = {
    nome: 'Millennium Falcon',
    piloto: 'Han Solo',
    'Ano de fabricação': 60
};
console.log(millenniumFalcon);
millenniumFalcon.copiloto = 'Chewbacca';
console.log('Ano:', millenniumFalcon['Ano de fabricação']);
console.log('Piloto:', millenniumFalcon.piloto);
const temHyperdrive = 'hyperdrive' in millenniumFalcon;
console.log(`A nave possui um hyperdrive? ${temHyperdrive}`);

const temCopiloto = 'copiloto' in millenniumFalcon;
console.log(`A nave tem copiloto? ${temCopiloto}`);

const droids = [
    {nome: 'R2-D2', funcao: 'Astromecânico'},
    {nome: 'C-3P0', funcao: 'Protocolo'}
];
droids[0].funcao = 'Herói da Aliança';
console.log('Função do R2-D2 atualizada:', droids[0]);