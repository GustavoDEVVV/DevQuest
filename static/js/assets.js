// ===== caminhos das imagens (personagens, chefes, icones, itens e medalhas) =====

const CH = {
  m: {
    b: [
      'assents/personagens/m/corpo-0.png',
      'assents/personagens/m/corpo-1.png',
      'assents/personagens/m/corpo-2.png'
    ],
    o: [
      'assents/personagens/m/roupa-0.png',
      'assents/personagens/m/roupa-1.png',
      'assents/personagens/m/roupa-2.png',
      'assents/personagens/m/roupa-3.png'
    ],
    h: [
      'assents/personagens/m/cabelo-0.png',
      'assents/personagens/m/cabelo-1.png',
      'assents/personagens/m/cabelo-2.png',
      'assents/personagens/m/cabelo-3.png'
    ],
    l: 'assents/personagens/m/perna-esq.png',
    r: 'assents/personagens/m/perna-dir.png'
  },
  f: {
    b: [
      'assents/personagens/f/corpo-0.png',
      'assents/personagens/f/corpo-1.png',
      'assents/personagens/f/corpo-2.png'
    ],
    o: [
      'assents/personagens/f/roupa-0.png',
      'assents/personagens/f/roupa-1.png',
      'assents/personagens/f/roupa-2.png',
      'assents/personagens/f/roupa-3.png'
    ],
    h: [
      'assents/personagens/f/cabelo-0.png',
      'assents/personagens/f/cabelo-1.png',
      'assents/personagens/f/cabelo-2.png',
      'assents/personagens/f/cabelo-3.png'
    ],
    l: 'assents/personagens/f/perna-esq.png',
    r: 'assents/personagens/f/perna-dir.png'
  }
};
// cada chefe: [imagem, largura, altura]
const BOSS = {
  vila1: [ 'assents/chefes/vila-1.png', 33, 35 ],
  vila2: [ 'assents/chefes/vila-2.png', 43, 44 ],
  vila3: [ 'assents/chefes/vila-3.png', 51, 59 ],
  html1: [ 'assents/chefes/html-1.png', 33, 39 ],
  html2: [ 'assents/chefes/html-2.png', 43, 49 ],
  html3: [ 'assents/chefes/html-3.png', 51, 61 ],
  css1: [ 'assents/chefes/css-1.png', 37, 37 ],
  css2: [ 'assents/chefes/css-2.png', 46, 46 ],
  css3: [ 'assents/chefes/css-3.png', 56, 56 ],
  js1: [ 'assents/chefes/js-1.png', 38, 32 ],
  js2: [ 'assents/chefes/js-2.png', 47, 39 ],
  js3: [ 'assents/chefes/js-3.png', 57, 54 ],
  git1: [ 'assents/chefes/git-1.png', 37, 39 ],
  git2: [ 'assents/chefes/git-2.png', 45, 49 ],
  git3: [ 'assents/chefes/git-3.png', 55, 61 ],
  py1: [ 'assents/chefes/py-1.png', 31, 35 ],
  py2: [ 'assents/chefes/py-2.png', 39, 45 ],
  py3: [ 'assents/chefes/py-3.png', 47, 60 ],
  java1: [ 'assents/chefes/java-1.png', 37, 39 ],
  java2: [ 'assents/chefes/java-2.png', 47, 49 ],
  java3: [ 'assents/chefes/java-3.png', 57, 61 ],
  castle1: [ 'assents/chefes/castle-1.png', 33, 38 ],
  castle2: [ 'assents/chefes/castle-2.png', 43, 48 ],
  castle3: [ 'assents/chefes/castle-3.png', 51, 60 ]
};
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
