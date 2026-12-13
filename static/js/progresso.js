// ===== estado do jogador e regras de progresso (xp, nivel, streak, conquistas) =====

let S = Svc.get();
let V = 'home';
let RID = null;
let PC = COLS[0];
const cnt = () => Object.keys(S.done).length;
const rdone = r => r.ms.every(m => S.done[m.id]);
const unl = i => i == 0 || rdone(RG[i - 1]);
const lvl = () => Math.floor(S.xp / 120) + 1;
const cls = l => l <= 5 ? 'Aprendiz' : l <= 10 ? 'Explorador' : l <= 20 ? 'Desenvolvedor' : l <= 30 ? 'Especialista' : 'Mestre';
const courses = () => CO.concat(S.courses || []);
const cur = () => {
  for (const r of RG) {
    if (!unl(r.i)) {
      break;
    }
    const m = r.ms.find(m => !S.done[m.id]);
    if (m) {
      return m;
    }
  }
  return null;
};
const nxt = () => {
  const c = cur();
  if (!c) {
    return null;
  }
  const a = RG.flatMap(r => r.ms);
  return a.slice(a.indexOf(c) + 1).find(m => !S.done[m.id] && unl(RG.findIndex(r => r.id == m.r))) || null;
};
// mostra um aviso rapido no canto da tela
function toast(t) {
  const e = document.createElement('div');
  e.className = 'toast';
  e.textContent = t;
  $('#toasts').append(e);
  setTimeout(() => e.remove(), 3000);
}
// zera as missoes diarias quando muda o dia
function daily() {
  if (S.d.day !== day()) {
    S.d = { day: day(), n: 0, xp: 0, lib: 0, claimed: 0 };
  }
}
// soma xp e avisa quando sobe de nivel
function gain(n) {
  const l = lvl();
  S.xp += n;
  daily();
  S.d.xp += n;
  toast('+' + n + ' XP');
  if (lvl() > l) {
    toast('Subiu para o nível ' + lvl() + '!');
  }
}
// confere se alguma conquista nova foi liberada
function chk() {
  ACH.forEach(a => {
    if (!S.ach[a[0]] && a[3]()) {
      S.ach[a[0]] = day();
      toast('Conquista: ' + a[1]);
    }
  });
}
// conclui a missao, atualiza streak, xp e libera a proxima regiao
function finish(id) {
  if (S.done[id]) {
    return;
  }
  const m = MS[id], r = RG.find(x => x.id == m.r);
  S.done[id] = day();
  daily();
  S.d.n++;
  const t = day();
  if (S.last !== t) {
    S.streak = S.last === new Date(Date.now() - 864e5).toLocaleDateString('sv') ? S.streak + 1 : 1;
    S.last = t;
  }
  gain(m.xp);
  if (rdone(r)) {
    gain(300);
    toast('Região concluída: ' + r.n);
    const n = RG[r.i + 1];
    if (n) {
      setTimeout(() => toast('Desbloqueada: ' + n.n), 600);
    }
  }
  chk();
  Svc.set(S);
}
// barra de progresso
const bar = p => `<div class="bar" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
