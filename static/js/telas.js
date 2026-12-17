// ===== telas do site: landing, mundo, regiao, missao, biblioteca e personagem =====

// tela do mundo: planeta, botoes do topo e menu hamburguer
function home() {
  daily();
  const c = cur(), l = lvl(), p = Math.round(cnt() / 24 * 100), st = S.start || (S.start = day()), days = Math.floor((Date.now() - new Date(st + 'T00:00:00')) / 864e5) + 1, mins = Object.keys(S.done).reduce((a, k) => a + (MS[k] ? MS[k].min : 0), 0), D = [['Concluir 1 miss\u00e3o', S.d.n >= 1], ['Ganhar 50 XP hoje', S.d.xp >= 50], ['Visitar a Biblioteca', S.d.lib]], all = D.every(x => x[1]);
  const row = (ic, a, b) => `<div class='st'><span>${I(ic, 12)} ${a}</span><b>${b}</b></div>`;
  return `<div class='view'><div id='mv' class='mv gm'><canvas id='gl' role='img' aria-label='Planeta do DevQuest. Arraste para girar.'></canvas><div id='pins'>${pinsHtml()}</div></div>
<div class='hud'><button class='hb tl' data-act='menu' aria-label='Abrir menu'>${I('menu', 24)}</button>
${c ? `<button class='hc' data-act='mission' data-id='${c.id}'><img src='${BOSS[c.id][0]}' alt=''><span><small>Miss\u00e3o atual</small><b>${esc(c.title)}</b></span></button>` : `<div class='hc'><b>Jornada completa!</b></div>`}
<div class='tr'><button class='hb' data-act='go' data-v='lib' aria-label='Biblioteca'>${I('book', 24)}</button><button class='hb' data-act='go' data-v='me' aria-label='Personagem'>${I('user', 24)}</button></div>
<div class='br'><button class='hb' data-act='zoom' data-z='1' aria-label='Aproximar'>+</button><button class='hb' data-act='zoom' data-z='-1' aria-label='Afastar'>\u2212</button><button class='hb' data-act='locate' aria-label='Centralizar na miss\u00e3o atual'>${I('map', 24)}</button></div></div>
<div id='scr' class='scr' data-act='menu' ${DR ? '' : 'hidden'}></div>
<aside id='dr' class='dr ${DR ? 'on' : ''}' aria-label='Menu'><div class='pn dk'><div class='pr'>${av(S.color, 64)}<div><h2>${esc(S.name)}</h2><span class='tag'>${cls(l)}</span><span class='tag g'>Nv ${l}</span></div></div>${bar(S.xp % 120 / 1.2)}<small>${S.xp} XP \u00b7 faltam ${120 - S.xp % 120} para o n\u00edvel ${l + 1}</small></div>
<div class='pn dk'><h2>Jornada</h2>${row('fire', 'Streak', S.streak + ' dia(s)')}${row('clock', 'Tempo de jornada', days + ' dia(s)')}${row('book', 'Estudado (est.)', Math.floor(mins / 60) + 'h ' + mins % 60 + 'min')}${row('star', 'Progresso', p + '% \u00b7 ' + cnt() + '/24')}</div>
<div class='pn dk'><h2>Di\u00e1rias</h2>${D.map(x => `<p>${I(x[1] ? 'ok' : 'star', 12)} ${x[0]}</p>`).join('')}<button class='btn p' data-act='chest' ${all && !S.d.claimed ? '' : 'disabled'}>${I('chest', 12)} ${S.d.claimed ? 'Ba\u00fa aberto' : 'Abrir ba\u00fa (+40 XP)'}</button></div>
<div class='dbt'><button class='btn g' data-act='go' data-v='me'>${I('user', 12)} Personagem e configura\u00e7\u00f5es</button><button class='btn' data-act='go' data-v='lib'>${I('book', 12)} Biblioteca</button><button class='btn' data-act='menu'>Fechar menu</button></div></aside></div>`;
}
const stat = (ic, v, l) => `<div class='stt'>${I(ic, 24)}<b>${v}</b><small>${l}</small></div>`;
const mrow = m => {
  const d = S.done[m.id], u = unl(RG.findIndex(r => r.id == m.r));
  return `<button class='mi ${d ? 'ok' : ''} ${u ? '' : 'lk'}' data-act='mission' data-id='${m.id}'><img class='mon' src='${BOSS[m.id][0]}' alt=''><span class='mt'><b>${esc(m.title)}</b><small>Inimigo: ${BNM[m.id]}</small><span><span class='tag'>${m.type}</span><span class='tag'>${m.dif}</span><span class='tag g'>${I('bolt', 12)} ${m.xp} XP</span></span></span>${d ? I('ok', 24) : !u ? I('lock', 24) : ''}</button>`;
};
// pagina de cada regiao
function regionV() {
  const r = RG.find(x => x.id == RID), d = r.ms.filter(m => S.done[m.id]).length, g = BOSS[r.id + 3];
  return `<div class='view pg'><button class='btn' data-act='go' data-v='home'>${I('back', 12)} Voltar ao mundo</button>
<section class='pn hd' style='--rc:${r.col};margin-top:14px'><div class='stg'><img src='${g[0]}' style='width:calc(${g[1]}*3px)' alt=''></div><div><h1>${r.n}</h1><p>Guardi\u00e3o: <b>${BNM[r.id + 3]}</b></p>${bar(d / 3 * 100)}<p><small>${d}/3 miss\u00f5es \u00b7 recompensa</small> <img class='itm' src='${IT[r.i]}' alt=''> <b>${r.it}</b></p></div></section>
<section class='pn'><h2>Miss\u00f5es</h2>${r.ms.map(mrow).join('')}</section>
<section class='pn'><h2>O que voc\u00ea vai aprender</h2><p>${r.tp.map(t => `<span class='tag'>${t}</span>`).join(' ')}</p></section>
<section class='pn'><h2>Cursos recomendados</h2>${r.c.map(id => courses().find(c => c.id == id)).map(c => `<p>${I('book', 12)} <a href='${esc(c.u)}' target='_blank' rel='noopener'>${esc(c.n)}</a> <small>${esc(c.p)}</small></p>`).join('')}</section></div>`;
}
// janela com os detalhes da missao
function modal(id) {
  const m = MS[id], r = RG.find(x => x.id == m.r), d = !!S.done[id], c = courses().find(x => x.id == r.c[0]), g = BOSS[id];
  const h = `<div class='ov' data-act='close'><div class='pn dlg' role='dialog' aria-modal='true' aria-label='${esc(m.title)}' style='--rc:${r.col}'><div class='dh'><div class='stg sm'><img src='${g[0]}' style='width:calc(${g[1]}*2px)' alt=''></div><div><small>${r.n} \u00b7 ${m.type}</small><h2 style='margin:4px 0'>${esc(m.title)}</h2><span class='tag'>${m.dif}</span><span class='tag'>${m.min} min</span><span class='tag g'>${I('bolt', 12)} ${m.xp} XP</span></div></div>
<p>${esc(m.desc)}</p><p>Inimigo: <b>${BNM[id]}</b></p><h3>Objetivos</h3><ol class='ob'>${m.obj.map(o => `<li>${o}</li>`).join('')}</ol>
<h3>Desafio pr\u00e1tico</h3><div class='box'><p><b>Enunciado:</b> ${esc(m.t)}</p><p><b>Dica:</b> ${r.tip}</p><p><b>Crit\u00e9rios:</b> o c\u00f3digo roda sem erros, atende ao enunciado e foi revisado por voc\u00ea.</p></div>
<p>${I('book', 12)} Curso: <a href='${esc(c.u)}' target='_blank' rel='noopener'>${esc(c.n)}</a></p><div class='act'><button class='btn g' data-act='bt-start' data-id='${id}'>${d ? 'Rejogar batalha' : 'Iniciar'}</button><button class='btn' data-act='close'>Fechar</button></div></div></div>`;
  const e = document.createElement('div');
  e.id = 'mo';
  e.innerHTML = h;
  document.body.append(e);
  e.querySelector('button').focus({ preventScroll: true });
}
// biblioteca de cursos
function lib() {
  return `<div class='view pg'><h1>Biblioteca do Aventureiro</h1><p>Certificado e carga hor\u00e1ria: confira no site de cada curso.</p><div class='gr'>${courses().map(c => `<article class='pn cc'><div class='ct'>${esc(c.p[0])}</div><div><h3>${esc(c.n)}</h3><p><small>${esc(c.p)}</small></p><p><span class='tag'>${esc(c.t)}</span><span class='tag'>${esc(c.lv)}</span><span class='tag'>${esc(c.lang)}</span></p><a class='btn g' href='${esc(c.u)}' target='_blank' rel='noopener'>Acessar curso</a>${c.custom ? `<button class='btn' data-act='delc' data-id='${c.id}'>Remover</button>` : ''}</div></article>`).join('')}</div>
<section class='pn' style='margin-top:24px'><h2>Cadastrar recurso</h2><input id='cn' placeholder='Nome do curso' aria-label='Nome'><input id='cp' placeholder='Plataforma' aria-label='Plataforma'><input id='ct' placeholder='Tecnologia' aria-label='Tecnologia'><input id='cu' placeholder='https://...' aria-label='Link'><button class='btn p' data-act='addc'>Adicionar</button></section></div>`;
}
// perfil do personagem e configuracoes
function me() {
  const l = lvl(), done = Object.keys(S.done).map(k => MS[k]).filter(Boolean);
  return `<div class='view pg'><section class='pn sheet'><div class='stg big'>${chr(S.color, '250px')}</div><div><h1>${esc(S.name)}</h1><p><span class='tag'>${cls(l)}</span><span class='tag g'>Nv ${l}</span></p>${bar(S.xp % 120 / 1.2)}<p><small>${S.xp} XP \u00b7 faltam ${120 - S.xp % 120} para o pr\u00f3ximo n\u00edvel</small></p><div class='stats'>${stat('fire', S.streak, 'dias de streak')}${stat('star', cnt() + '/24', 'miss\u00f5es')}${stat('map', RG.filter(rdone).length + '/8', 'regi\u00f5es')}</div></div></section>
<section class='pn'><h2>Equipamentos</h2><div class='items'>${RG.map(r => `<div class='slot ${rdone(r) ? '' : 'off'}'><img src='${IT[r.i]}' alt=''><small>${r.it}</small></div>`).join('')}</div></section>
<section class='pn'><h2>Conquistas</h2><div class='meds'>${ACH.map((a, i) => `<div class='med ${S.ach[a[0]] ? '' : 'off'}'><img src='${MD[i]}' alt=''><div><b>${a[1]}</b><small>${a[2]}</small></div></div>`).join('')}</div></section>
<section class='pn'><h2>Hist\u00f3rico</h2>${done.length ? done.map(m => `<p class='hi'><img class='mon sm' src='${BOSS[m.id][0]}' alt=''> <span>${esc(m.title)}</span> <small>${S.done[m.id]}</small></p>`).join('') : '<p>Nenhuma miss\u00e3o conclu\u00edda ainda. Sua hist\u00f3ria come\u00e7a no mundo!</p>'}</section>
<section class='pn' id='cfg'><h2>Configura\u00e7\u00f5es</h2><label for='rn'>Nome do aventureiro</label><input id='rn' value='${esc(S.name)}'><button class='btn p' data-act='rename'>Salvar nome</button><h3>Apar\u00eancia</h3>${creator()}<h3>Zona de perigo</h3><button class='btn' data-act='reset'>${RS ? 'Confirmar: apagar progresso' : 'Reiniciar aventura'}</button></section></div>`;
}
let RS = 0;
// preenche as partes da home que dependem do personagem escolhido
function atualizarHome() {
  $('#mas').innerHTML = mascot(PC);
  $('#pv').innerHTML = chr(PC, 'clamp(100px,17vw,210px)', 'wk');
}
// desenha o cabecalho e a tela atual (a home fica no index.html)
function render() {
  document.body.classList.toggle('lp', !S);
  $('#home').hidden = !!S;
  $('#app').hidden = !S;
  if (!S) {
    document.body.classList.remove('mp');
    $('#hd').innerHTML = '';
    atualizarHome();
    return;
  }
  const t = [['home', 'Aventura', 'map'], ['lib', 'Biblioteca', 'book'], ['me', 'Personagem', 'user']];
  $('#hd').innerHTML = `<span class="brand">${av(S.color, 30)} DevQuest</span><span class="chip">${I('bolt', 12)} Nv ${lvl()} · ${S.xp} XP</span><nav>${t.map(x => `<button class="tab" data-act="go" data-v="${x[0]}" ${V == x[0] || (V == 'region' && x[0] == 'home') ? 'aria-current="true"' : ''}>${I(x[2])} ${x[1]}</button>`).join('')}</nav>`;
  if (V == 'lib') {
    daily();
    S.d.lib = 1;
    Svc.set(S);
  }
  $('#app').innerHTML = V == 'home' ? home() : V == 'region' ? regionV() : V == 'lib' ? lib() : me();
  document.body.classList.toggle('mp', V == 'home');
  if (V == 'home') {
    gInit();
  }
}
