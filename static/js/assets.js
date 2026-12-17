// ===== caminhos das imagens (personagens, chefes, icones, itens e medalhas) =====

// personagem: folhas de sprite com 5 quadros por linha (parado, andando, correndo, pulando)
// as camadas se somam: base + pele + roupa + cabelo (e cabelo de tras so na menina)
const SPR = {
  fw: 56,
  fh: 96,
  bust: 33,
  base: 'assents/personagens/base.png',
  pele: [ 'assents/personagens/pele-0.png', 'assents/personagens/pele-1.png', 'assents/personagens/pele-2.png' ],
  roupa: [ 'assents/personagens/roupa-0.png', 'assents/personagens/roupa-1.png', 'assents/personagens/roupa-2.png', 'assents/personagens/roupa-3.png' ],
  cabelo: [ 'assents/personagens/cabelo-0.png', 'assents/personagens/cabelo-1.png', 'assents/personagens/cabelo-2.png', 'assents/personagens/cabelo-3.png' ],
  cabeloTras: [ 'assents/personagens/cabelo-tras-0.png', 'assents/personagens/cabelo-tras-1.png', 'assents/personagens/cabelo-tras-2.png', 'assents/personagens/cabelo-tras-3.png' ]
};

// cada chefe: [miniatura, largura, altura]
const BOSS = {
  vila1: [ 'assents/chefes/vila-1.png', 50, 48 ],
  vila2: [ 'assents/chefes/vila-2.png', 59, 60 ],
  vila3: [ 'assents/chefes/vila-3.png', 68, 70 ],
  html1: [ 'assents/chefes/html-1.png', 55, 68 ],
  html2: [ 'assents/chefes/html-2.png', 64, 84 ],
  html3: [ 'assents/chefes/html-3.png', 72, 96 ],
  css1: [ 'assents/chefes/css-1.png', 76, 56 ],
  css2: [ 'assents/chefes/css-2.png', 96, 66 ],
  css3: [ 'assents/chefes/css-3.png', 96, 76 ],
  js1: [ 'assents/chefes/js-1.png', 69, 48 ],
  js2: [ 'assents/chefes/js-2.png', 81, 60 ],
  js3: [ 'assents/chefes/js-3.png', 93, 69 ],
  git1: [ 'assents/chefes/git-1.png', 61, 57 ],
  git2: [ 'assents/chefes/git-2.png', 73, 67 ],
  git3: [ 'assents/chefes/git-3.png', 82, 76 ],
  py1: [ 'assents/chefes/py-1.png', 43, 52 ],
  py2: [ 'assents/chefes/py-2.png', 51, 66 ],
  py3: [ 'assents/chefes/py-3.png', 58, 76 ],
  java1: [ 'assents/chefes/java-1.png', 56, 72 ],
  java2: [ 'assents/chefes/java-2.png', 66, 87 ],
  java3: [ 'assents/chefes/java-3.png', 75, 96 ],
  castle1: [ 'assents/chefes/castle-1.png', 47, 67 ],
  castle2: [ 'assents/chefes/castle-2.png', 55, 85 ],
  castle3: [ 'assents/chefes/castle-3.png', 62, 96 ]
};
// folha de animacao do chefe: 4 colunas x 3 linhas de 96px (parado, ataque e dano)
const folhaChefe = id => `assents/chefes/${id.replace(/(\d)$/, '-$1')}-folha.png`;
const IC = {
  fire: 'assents/icones/fire.png',
  star: 'assents/icones/star.png',
  chest: 'assents/icones/chest.png',
  lock: 'assents/icones/lock.png',
  map: 'assents/icones/map.png',
  book: 'assents/icones/book.png',
  user: 'assents/icones/user.png',
  bolt: 'assents/icones/bolt.png',
  clock: 'assents/icones/clock.png',
  ok: 'assents/icones/ok.png',
  back: 'assents/icones/back.png',
  menu: 'assents/icones/menu.png'
};
const IT = [
  'assents/itens/cajado.png',
  'assents/itens/elmo.png',
  'assents/itens/capa.png',
  'assents/itens/botas.png',
  'assents/itens/corda.png',
  'assents/itens/amuleto.png',
  'assents/itens/armadura.png',
  'assents/itens/coroa.png'
];
const MD = [
  'assents/medalhas/medalha-1.png',
  'assents/medalhas/medalha-2.png',
  'assents/medalhas/medalha-3.png',
  'assents/medalhas/medalha-4.png',
  'assents/medalhas/medalha-5.png',
  'assents/medalhas/medalha-6.png',
  'assents/medalhas/medalha-7.png'
];
// icone em pixel art (tamanhos multiplos de 12 ficam mais nitidos)
const I = (n, s = 18) => {
  const w = 12 * Math.max(1, Math.round(s / 12));
  return `<img class='ic' src='${IC[n === 'map' ? 'map' : n]}' width='${w}' height='${w}' alt=''>`;
};
