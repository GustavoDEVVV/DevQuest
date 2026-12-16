// ===== personagem em pixel art, criador de personagem e mascote =====

const px = (rows, pal, s) => rows.map((r, y) => [...r].map((ch, x) => pal[ch] ? `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="${pal[ch]}"/>` : '').join('')).join('');
const SP = [
  ['....kkkk....', '...kccccck..', '..kcccccccck', '.kccccccccck', 'kkkkkkkkkkkk', '.kwwwwwwwwk.', '.kwwwwwwwwk.', '.kwwkkkkwwk.', '.kwwkppkwwk.', '.kwwkppkwwk.', '.kkkkkkkkkk.'],
  ['....kkkk....', '..kkcccckk..', '.kccccccccck', '.kccwcccccck', '.kcccccccck.', '..kkcccckk..', '....kbbk....', '....kbbk....', '...kkbbkk...'],
  ['..k.k..k.k..', '..kkkkkkkk..', '..kccccccck.', '..kcwcccwck.', '..kccccccck.', '..kccckkcck.', '..kcckppkck.', '..kccckkcck.', '..kkkkkkkkk.'],
  ['......kk....', '.....kcck...', '....kccwck..', '...kcccccck.', '..kcccwcccck', '.kccccccccck', 'kcccccccccck', 'kkkkkkkkkkkk'],
  ['.....kk.....', '....kwwk....', '...kwwwwk...', '..kcwwwcck..', '.kcccwcccck.', 'kcccccccccck', 'kkkkkkkkkkkk'],
  ['.....kk.....', '....kcck....', '...kcwcck...', '..kcccccck..', '...kcccck...', '..kcccwcck..', '.kcccccccck.', 'kcccccccccck', '....kbbk....', '....kbbk....'],
  ['....kkkk....', '....kwwk.kk.', 'kkkkkwwkkcck', 'kcckkwkkkcck', 'kccckwwkkcck', 'kcckkwwkkcck', 'kccckwwkkcck', 'kkkkkkkkkkkk'],
  ['k.kk.kk.kk.k', 'kkkkkkkkkkkk', 'kcccccccccck', 'kccwccccwcck', 'kcccckkcccck', 'kccckyykccck', 'kccckyykccck', 'kkkkkkkkkkkk']
];
// opcoes do criador de personagem
const SK = [ '#f2c29b', '#c98f64', '#8d5a3c' ];
const HC = [ '#6b3f21', '#2a2230', '#e0b35a', '#b8452b' ];
const PCF = { g: 'm', s: 0, h: 0 };
const ci = c => Math.max(0, COLS.indexOf(c));
const cfg = () => S ? { g: S.g || 'm', s: S.sk || 0, h: S.hr || 0, c: ci(S.color) } : { ...PCF, c: ci(PC) };
// junta as camadas do personagem de acordo com as escolhas
const camadasPersonagem = f => {
  const l = [];
  if (f.g == 'f') l.push(SPR.cabeloTras[f.h]);
  l.push(SPR.base, SPR.pele[f.s], SPR.roupa[f.c], SPR.cabelo[f.h]);
  return l.map(u => `<i style="background-image:url(${u})"></i>`).join('');
};
// personagem de corpo inteiro. h = altura (numero em px ou valor css)
// m = animacao: '' parado, 'wk' andando, 'rn' correndo, 'jp' pulando, 'hurt' machucado
const chr = (c, h, m) => {
  const f = cfg();
  return `<div class='sp ${m || ''}' style='--u:calc((${typeof h == 'number' ? h + 'px' : h}) / ${SPR.fh})' role='img' aria-label='Personagem'>${camadasPersonagem(f)}</div>`;
};
// busto (rosto e ombros) para o menu e o cabecalho
const av = (c, s = 80) => {
  const f = cfg(), u = s / SPR.fw;
  return `<div class='bs' style='width:${s}px;height:${s}px' role='img' aria-label='Avatar'><div class='sp st' style='--u:${u.toFixed(3)}px;top:${(-SPR.bust * u).toFixed(1)}px'>${camadasPersonagem(f)}</div></div>`;
};
const ico = (i, c) => {
  const r = SP[i];
  return `<g transform="translate(-30 ${22 - r.length * 5})">${px(r, { k: '#000', c, w: '#F5F0E8', p: '#7957D5', b: '#8a5a2b', y: '#FFD166' }, 5)}</g>`;
};
function creator() {
  const q = S ? { g: S.g || 'm', s: S.sk || 0, h: S.hr || 0, c: ci(S.color) } : { ...PCF, c: ci(PC) }, L = { s: 'Pele', h: 'Cabelo', c: 'Moletom' }, sw = (k, arr, cur) => arr.map((c, i) => `<button class='sw' style='background:${c}' aria-label='${L[k]} ${i + 1}' data-act='pk' data-k='${k}' data-v='${i}' aria-pressed='${cur == i}'></button>`).join(' ');
  return `<div class='crt'><p><b>Personagem</b> <button class='tab' data-act='pk' data-k='g' data-v='m' aria-pressed='${q.g == 'm'}'>Menino</button> <button class='tab' data-act='pk' data-k='g' data-v='f' aria-pressed='${q.g == 'f'}'>Menina</button></p><p><b>Pele</b> ${sw('s', SK, q.s)}</p><p><b>Cabelo</b> ${sw('h', HC, q.h)}</p><p><b>Moletom</b> ${sw('c', COLS, q.c)}</p></div>`;
}
const PL = { k: '#000', w: '#F5F0E8', p: '#7957D5', b: '#8a5a2b', y: '#FFD166' };
const MSP = ['.......kk.......', '......kcck......', '.....kccwck.....', '...kkkccccckkk..', '..kkwwwwwwwwkk..', '.kwwwwwwwwwwwwk.', '.kwwwwwwwwwwwwk.', 'kwwseewwwwseewwk', 'kwweeewwwweeewwk', 'kwweeewwwweeewwk', 'kwppwwwwwwwwppwk', 'kwwwwwwkkwwwwwwk', '.kwwwwwwwwwwwwk.', '.kwwkwwwwwwkwwk.', '.kwk.kwwwwk.kwk.', '..k...kkkk...k..'];
const HRT = ['.kk.kk.', 'kppkppk', 'kpppppk', '.kpppk.', '..kpk..', '...k...'];
const SPK = ['..y..', '..y..', 'yyyyy', '..y..', '..y..'];
const CLD = ['..kkkk....', '.kwwwwkkk.', 'kwwwwwwwwk', 'kkkkkkkkkk'];
const STAR = ['....k....', '...kyk...', '...kyk...', 'kkkkykkkk', 'kyyyyyyyk', '.kyyyyyk.', '..kyyyk..', '.kyykyyk.', '.kk...kk.'];
const BOOK = ['kkkkkkkkkk', 'kccckwwwwk', 'kcwckwkkwk', 'kccckwwwwk', 'kcwckwkkwk', 'kccckwwwwk', 'kkkkkkkkkk'];
const mascot = (c, w) => `<svg viewBox='0 0 160 160' ${w ? `width='${w}' height='${w}'` : ''} shape-rendering='crispEdges' role='img' aria-label='Mascote Byte'>${px(MSP, { k: '#000', w: '#fff', c, e: '#211B38', s: '#fff', p: '#FF9DBB' }, 10)}</svg>`;
