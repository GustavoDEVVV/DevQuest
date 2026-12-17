// ===== batalha contra o chefe: perguntas, vida, erros e explicacoes no final =====

let B = null;
// monta a batalha com as perguntas da missao
function bStart(id) {
  const m = MS[id], r = RG.find(x => x.id == m.r), q = QZ[r.id], k = +id.slice(-1), L = k == 1 ? q.slice(0, 3) : k == 2 ? q.slice(1) : q;
  B = { id, r, nm: BNM[id], k: k - 1, qs: L.map(a => ({ q: a[0], o: a[1].map((t, i) => [t, i]).sort(() => Math.random() - .5), c: a[2], x: a[3] })), i: 0, bh: 100, ph: 100, err: [], p: 'intro', dmg: Math.ceil(100 / (L.length - 1)) };
  $('#mo')?.remove();
  if (!$('#bt')) {
    const e = document.createElement('div');
    e.id = 'bt';
    e.className = 'bt';
    e.setAttribute('role', 'dialog');
    e.setAttribute('aria-modal', 'true');
    e.setAttribute('aria-label', 'Batalha');
    document.body.append(e);
  }
  bRender();
}
// acoes da batalha: iniciar, responder, continuar, ver resultado
function bAct(a, t) {
  const b = B;
  if (a == 'bt-start') {
    bStart(t.dataset.id);
    return;
  }
  if (!b) {
    return;
  }
  if (a == 'bt-exit') {
    $('#bt')?.remove();
    B = null;
    render();
    return;
  }
  if (a == 'bt-retry') {
    bStart(b.id);
    return;
  }
  if (a == 'bt-go') {
    b.p = 'q';
    b.ev = null;
  }
  else if (a == 'bt-ans') {
    const q = b.qs[b.i], k = +t.dataset.k, ok = k == q.c, nm = i => q.o.find(x => x[1] == i)[0];
    if (ok) {
      b.bh = Math.max(0, b.bh - b.dmg);
      b.ev = 'boss';
    }
    else {
      b.ph = Math.max(0, b.ph - 34);
      b.ev = 'me';
      b.err.push({ q: q.q, mine: nm(k), right: nm(q.c), x: q.x });
    }
    b.ok = ok;
    b.p = 'fb';
  }
  else if (a == 'bt-next') {
    b.ev = null;
    b.i++;
    if (b.bh <= 0 || b.ph <= 0 || b.i >= b.qs.length) {
      b.p = 'end';
      b.win = b.bh <= 0;
      if (b.win && !b.paid) {
        b.paid = 1;
        finish(b.id);
      }
    }
    else {
      b.p = 'q';
    }
  }
  else if (a == 'bt-rev') {
    b.p = 'rev';
  }
  bRender();
}
// desenha a tela da batalha
function bRender() {
  const b = B, r = b.r, N = b.qs.length, q = b.qs[b.i], E = b.ev, sp = (a, pal, s) => px(a, pal, s);
  const hp = (n, l, p, c) => `<div class='hpb ${c}'><div><b>${esc(n)}</b> Nv${l}</div><div class='hpr'><small>HP</small><div class='bar hp'><i style='width:${p}%;background:${p > 50 ? '#76D68B' : p > 20 ? '#FFD166' : '#E85D4A'}'></i></div></div></div>`;
  let d = '';
  if (b.p == 'intro') {
    d = `<h2>${esc(b.nm)} apareceu!</h2><p>Acerte as perguntas para derrotar o chefe. Cada erro custa vida do seu aventureiro.</p><button class='btn g' data-act='bt-go'>Lutar</button><button class='btn' data-act='bt-exit'>Fugir</button>`;
  }
  else if (b.p == 'q') {
    d = `<small>Golpe ${b.i + 1} de ${N}</small><p><b>${esc(q.q)}</b></p><div class='ops'>${q.o.map(o => `<button class='btn bo' data-act='bt-ans' data-k='${o[1]}'>${esc(o[0])}</button>`).join('')}</div>`;
  }
  else if (b.p == 'fb') {
    d = `<h2>${b.ok ? 'Acertou!' : 'Errou!'}</h2><p>${b.ok ? esc(b.nm) + ' perdeu ' + b.dmg + '% de vida.' : 'Você perdeu 34% de vida.'}</p><p><small>As explicações dos erros aparecem no fim da batalha.</small></p><button class='btn g' data-act='bt-next'>Continuar</button>`;
  }
  else if (b.p == 'end') {
    d = b.win ? `<h2>Vitória!</h2><p>Você derrotou ${esc(b.nm)} e a missão foi concluída.</p><button class='btn g' data-act='bt-rev'>Ver resultado</button>` : `<h2>Derrota...</h2><p>${b.ph <= 0 ? 'Sua vida acabou.' : esc(b.nm) + ' resistiu aos seus golpes.'}</p><button class='btn g' data-act='bt-rev'>Ver resultado</button>`;
  }
  else {
    d = `<h2>${b.win ? 'Missão concluída' : 'Tente de novo'}</h2><p>Acertos: ${b.i - b.err.length} de ${b.i} respondidas · Erros: ${b.err.length}</p>${b.err.length ? b.err.map(e => `<div class='rv'><p><b>${esc(e.q)}</b></p><p>Sua resposta: ${esc(e.mine)}</p><p>Resposta certa: ${esc(e.right)}</p><p>${esc(e.x)}</p></div>`).join('') : '<p>Nenhum erro. Perfeito!</p>'}${b.win ? '' : `<button class='btn g' data-act='bt-retry'>Tentar de novo</button>`}<button class='btn' data-act='bt-exit'>Voltar ao mapa</button>`;
  }
  $('#bt').innerHTML = `<div class='bscn'>${hp(b.nm, 5 + r.i * 4 + b.k, b.bh, 't')}<div class='bb ${E == 'boss' ? 'hit' : ''} ${E == 'me' ? 'batk' : ''} ${b.win && (b.p == 'end' || b.p == 'rev') ? 'faint' : ''}'><div class='boss ${E == 'me' ? 'atk' : E == 'boss' ? 'hurt' : ''}' style='background-image:url(${folhaChefe(b.id)})' role='img' aria-label='${esc(b.nm)}'></div></div><div class='bc'>${mascot(S.color)}</div><div class='bp ${E == 'me' ? 'hit' : ''} ${E == 'boss' ? 'atk' : ''}'>${chr(S.color, 'calc(96*var(--bu))', b.win && (b.p == 'end' || b.p == 'rev') ? 'jp' : E == 'boss' ? 'rn' : E == 'me' ? 'hurt' : '')}</div>${hp(S.name, lvl(), b.ph, 'm')}</div><div class='bdl'>${d}</div>`;
}
