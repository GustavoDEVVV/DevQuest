// ===== eventos de clique e teclado, e inicio do site =====

// clique em qualquer elemento com data-act
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) {
    return;
  }
  const a = t.dataset.act, id = t.dataset.id;
  if (a == 'close' && e.target !== t && t.classList.contains('ov')) {
    return;
  }
  if (a == 'close') {
    $('#mo')?.remove();
    return;
  }
  if (a == 'scroll') {
    document.getElementById(t.dataset.t)?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (a == 'pk') {
    const k = t.dataset.k, v = t.dataset.v, n = k == 'g' ? v : +v;
    if (S) {
      if (k == 'c') {
        S.color = COLS[n];
      }
      else {
        S[{ g: 'g', s: 'sk', h: 'hr' }[k]] = n;
      }
      Svc.set(S);
      render();
      return;
    }
    if (k == 'c') {
      PC = COLS[n];
    }
    else {
      PCF[k] = n;
    }
    document.querySelectorAll(`[data-act=pk][data-k=${k}]`).forEach(b => b.setAttribute('aria-pressed', b == t));
    $('#pv').innerHTML = chr(PC, 'clamp(100px,17vw,210px)', 'wk');
    $('#mas').innerHTML = mascot(PC);
    return;
  }
  if (a.startsWith('bt-')) {
    bAct(a, t);
    return;
  }
  if (a == 'menu') {
    DR = !DR;
    $('#dr').classList.toggle('on', DR);
    $('#scr').hidden = !DR;
    return;
  }
  if (a == 'zoom') {
    GL.z = Math.min(1.3, Math.max(.55, GL.z * (t.dataset.z > 0 ? .85 : 1.18)));
    return;
  }
  if (a == 'locate') {
    gFocus();
    return;
  }
  if (a == 'focusnm') {
    $('#nm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('#nm').focus();
    return;
  }
  if (a == 'pick') {
    PC = t.dataset.c;
    $('#mas').innerHTML = mascot(PC);
    $('#pv').innerHTML = chr(PC, 'clamp(100px,17vw,210px)', 'wk');
    document.querySelectorAll('.sw').forEach(b => b.setAttribute('aria-pressed', b == t));
    return;
  }
  if (a == 'start') {
    const n = $('#nm').value.trim();
    if (!n) {
      toast('Escolha um nome para seu aventureiro');
      return;
    }
    S = { name: n, color: PC, g: PCF.g, sk: PCF.s, hr: PCF.h, xp: 0, done: {}, start: day(), streak: 0, last: '', d: { day: day(), n: 0, xp: 0, lib: 0, claimed: 0 }, ach: {}, courses: [] };
    Svc.set(S);
    toast('Sua aventura começa agora!');
    V = 'home';
  }
  else if (a == 'go') {
    V = t.dataset.v;
    RS = 0;
    DR = 0;
  }
  else if (a == 'region') {
    const r = RG.find(x => x.id == id);
    if (!unl(r.i)) {
      toast('Conclua ' + RG[r.i - 1].n + ' para desbloquear');
      return;
    }
    RID = id;
    V = 'region';
    scrollTo(0, 0);
  }
  else if (a == 'mission') {
    const mm = MS[id];
    if (!unl(RG.findIndex(r => r.id == mm.r))) {
      toast('Conclua a região anterior para liberar esta missão');
      return;
    }
    modal(id);
    return;
  }
  else if (a == 'done') {
    finish(id);
    $('#mo')?.remove();
  }
  else if (a == 'chest') {
    daily();
    if (!S.d.claimed) {
      S.d.claimed = 1;
      gain(40);
      Svc.set(S);
    }
  }
  else if (a == 'addc') {
    const n = $('#cn').value.trim(), u = $('#cu').value.trim();
    if (!n || !/^https?:\/\//.test(u)) {
      toast('Informe nome e um link http(s) válido');
      return;
    }
    S.courses.push({ id: 'u' + Date.now(), n, p: $('#cp').value || '—', t: $('#ct').value || '—', lv: '—', lang: '—', u, custom: 1 });
    Svc.set(S);
  }
  else if (a == 'delc') {
    S.courses = S.courses.filter(c => c.id != id);
    Svc.set(S);
  }
  else if (a == 'color') {
    S.color = t.dataset.c;
    Svc.set(S);
  }
  else if (a == 'rename') {
    S.name = $('#rn').value.trim() || S.name;
    Svc.set(S);
    toast('Perfil salvo');
  }
  else if (a == 'reset') {
    if (!RS) {
      RS = 1;
    }
    else {
      Svc.reset();
      S = null;
      RS = 0;
      V = 'home';
    }
  }
  render();
});
document.addEventListener('keydown', e => {
  if (e.key == 'Escape') {
    $('#mo')?.remove();
  }
  if (e.key == 'Enter' && e.target.id == 'nm') {
    $('[data-act=start]').click();
  }
  if ((e.key == 'Enter' || e.key == ' ') && e.target.matches('.node,.pin,.rg')) {
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});
// garante os campos novos em saves antigos
if (S) {
  S.ach = S.ach || {};
  S.courses = S.courses || [];
  S.d = S.d || { day: day(), n: 0, xp: 0, lib: 0, claimed: 0 };
}
// inicia o site
render();
