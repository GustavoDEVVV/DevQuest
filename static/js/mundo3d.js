// ===== mundo 3d (globo) feito com three.js, pinos das missoes e interacao com arrastar e zoom =====

let DR = false;
let drag = 0;
const GL = { z: 1, vx: 0, vy: 0 };
const nrm = v => {
  const l = Math.hypot(...v);
  return v.map(x => x / l);
};
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const LL = [[-40, 0], [-10, 45], [25, 90], [45, 135], [20, 180], [-15, 225], [-45, 270], [10, 315]];
const RD = LL.map(([a, o]) => {
  a *= Math.PI / 180;
  o *= Math.PI / 180;
  return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)];
});
const PD = (i, k) => {
  const d = RD[i], t1 = nrm(crs(d, [0, 1, 0])), t2 = crs(d, t1), a = [3.5, 5.9, 1.57][k];
  return nrm(d.map((x, j) => x + (t1[j] * Math.cos(a) + t2[j] * Math.sin(a)) * .2));
};
// monta o planeta: terreno, construcoes, arvores e nuvens
function gBuild() {
  const T = THREE, R = 10, thr = .05, g = new T.Group(), RC = RG.map(r => new T.Color(r.col)), C = h => new T.Color(h), up = new T.Vector3(0, 1, 0), V = a => new T.Vector3(...a);
  const ang = u => RD.map(d => Math.acos(Math.max(-1, Math.min(1, u[0] * d[0] + u[1] * d[1] + u[2] * d[2]))));
  const f = u => {
    const x = u[0] * 3, y = u[1] * 3, z = u[2] * 3, v = (Math.sin(x * 1.1 + Math.sin(y * 1.3 + z)) + Math.sin(y * 1.7 + Math.sin(z * 1.9 + x * .7)) * .8 + Math.sin(z * 2.3 + x * 1.3 + Math.sin(y * 2.9)) * .5) / 2.3, m = Math.min(...ang(u));
    return m < .32 ? thr + .1 : m < .6 ? Math.max(v, thr + .08) : v;
  };
  const rad = u => {
    const v = f(u);
    return v < thr ? R - .15 : R + Math.floor((v - thr) * 4) * .2;
  };
  GL.rad = rad;
  const geo = new T.IcosahedronGeometry(R, 30), P = geo.attributes.position, col = new Float32Array(P.count * 3), PAL = { d: C('#2a86d8'), s: C('#4aa3ea'), b: C('#f0e2a8'), g: ['#8cc63f', '#a2d457', '#78b73a'].map(C), k: C('#9aa0b5') };
  for (let i = 0; i < P.count; i += 3) {
    let cx = 0, cy = 0, cz = 0;
    for (let j = 0; j < 3; j++) {
      cx += P.getX(i + j);
      cy += P.getY(i + j);
      cz += P.getZ(i + j);
    }
    const l = Math.hypot(cx, cy, cz), uc = [cx / l, cy / l, cz / l], v = f(uc), A = ang(uc), m = Math.min(...A);
    let k = v < thr - .35 ? PAL.d : v < thr ? PAL.s : v < thr + .1 ? PAL.b : v > .8 ? PAL.k : PAL.g[Math.floor((Math.sin(uc[0] * 40) + Math.sin(uc[2] * 37 + uc[1] * 20) + 2) * .75) % 3];
    if (m < .55 && v >= thr) {
      k = k.clone().lerp(RC[A.indexOf(m)], .32);
    }
    for (let j = 0; j < 3; j++) {
      const x = P.getX(i + j), y = P.getY(i + j), z = P.getZ(i + j), q = Math.hypot(x, y, z), u = [x / q, y / q, z / q], r = rad(u);
      P.setXYZ(i + j, u[0] * r, u[1] * r, u[2] * r);
      col.set([k.r, k.g, k.b], (i + j) * 3);
    }
  }
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  g.add(new T.Mesh(geo, new T.MeshLambertMaterial({ vertexColors: true })));
  const M = c => new T.MeshLambertMaterial({ color: c }), bx = (w, h, d, c, x, y, z) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c));
    m.position.set(x, y, z);
    return m;
  }, cn = (r, h, c, x, y, z) => {
    const m = new T.Mesh(new T.ConeGeometry(r, h, 4), M(c));
    m.position.set(x, y, z);
    m.rotation.y = .785;
    return m;
  };
  const LM = [c => [bx(1.2, .8, 1.2, '#efe3d2', 0, .4, 0), cn(1, .7, c, 0, 1.15, 0), bx(.3, .45, .05, '#5b3a29', 0, .22, .61)], c => [bx(.4, 1, .4, '#7a4b2a', 0, .5, 0), bx(1.3, .9, 1.3, c, 0, 1.4, 0), bx(.8, .7, .8, c, 0, 2.1, 0)], c => [bx(.9, 2, .9, c, 0, 1, 0), cn(.9, .9, '#7957D5', 0, 2.45, 0), bx(.25, .35, .05, '#fff', 0, 1.4, .46)], c => [cn(1.6, 1.8, c, 0, .9, 0), bx(.25, .8, .25, '#4fa84a', 1.9, .4, .3), bx(.25, .25, .25, '#4fa84a', 1.7, .6, .3)], c => [cn(1.5, 2.4, '#8A93C9', -.4, 1.2, 0), cn(1.1, 1.7, '#6C75B8', 1.2, .85, .3), cn(.45, .7, '#fff', -.4, 2.15, 0)], c => [bx(.3, .9, .3, '#f3e9d0', 0, .45, 0), bx(1.5, .45, 1.5, c, 0, 1.05, 0), bx(.2, .5, .2, '#f3e9d0', -1.1, .25, .3), bx(.8, .3, .8, '#f4c542', -1.1, .65, .3)], c => [bx(.8, 1.2, .8, c, -.9, .6, 0), bx(.9, 2.2, .9, '#F5F0E8', 0, 1.1, 0), bx(.8, .9, .8, c, .95, .45, .2), bx(.2, .2, .05, '#FFD166', 0, 1.4, .46)], c => [bx(2, 1, 1.4, '#e9e1fa', 0, .5, 0), bx(.6, 1.9, .6, c, -1.1, .95, 0), bx(.6, 1.9, .6, c, 1.1, .95, 0), cn(.5, .5, '#FFD166', -1.1, 2.15, 0), cn(.5, .5, '#FFD166', 1.1, 2.15, 0), bx(.05, .9, .05, '#211B38', 0, 1.45, 0), bx(.4, .25, .05, '#FFD166', .22, 1.75, 0)]];
  GL.fg = RG.map((r, i) => {
    const o = new T.Group();
    LM[i](r.col).forEach(m => o.add(m));
    o.position.copy(V(RD[i]).multiplyScalar(R));
    o.quaternion.setFromUnitVectors(up, V(RD[i]));
    o.scale.setScalar(1.15);
    g.add(o);
    const m = new T.Mesh(new T.SphereGeometry(2.1, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6 }));
    m.position.copy(V(RD[i]).multiplyScalar(R + 1));
    g.add(m);
    return m;
  });
  const dm = new T.Object3D(), rn = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(11), place = (d, r, sc) => {
    dm.position.set(d[0] * r, d[1] * r, d[2] * r);
    dm.quaternion.setFromUnitVectors(up, V(d));
    dm.rotateY(rn() * 6);
    dm.scale.setScalar(sc);
    dm.updateMatrix();
    return dm.matrix;
  };
  const pine = new T.InstancedMesh(new T.ConeGeometry(.32, 1.1, 5), M('#14727a'), 170), bush = new T.InstancedMesh(new T.BoxGeometry(.55, .55, .55), M('#4f9a2a'), 110), fl = new T.InstancedMesh(new T.BoxGeometry(.12, .12, .12), M('#fff'), 260), FC = ['#ffd23f', '#ff7aa8', '#8b5cf6', '#ffffff', '#ff8a3d'].map(C);
  let a = 0, b = 0, n = 0;
  for (let t = 0; t < 7000 && (a < 170 || b < 110 || n < 260); t++) {
    const u = nrm([rn() - .5, rn() - .5, rn() - .5]), v = f(u), m = Math.min(...ang(u));
    if (v < thr + .12 || v > .8 || m < .62) {
      continue;
    }
    const r = rad(u), q = rn();
    if (q < .4 && a < 170) {
      pine.setMatrixAt(a++, place(u, r + .5, .9 + rn() * .5));
    }
    else if (q < .65 && b < 110) {
      bush.setMatrixAt(b++, place(u, r + .25, .8 + rn() * .5));
    }
    else if (n < 260) {
      fl.setMatrixAt(n, place(u, r + .06, 1));
      fl.setColorAt(n, FC[n % 5]);
      n++;
    }
  }
  pine.count = a;
  bush.count = b;
  fl.count = n;
  if (fl.instanceColor) {
    fl.instanceColor.needsUpdate = true;
  }
  g.add(pine, bush, fl);
  for (let i = 0; i < 14; i++) {
    const d = nrm([rn() - .5, rn() - .5, rn() - .5]), o = new T.Group();
    for (let j = 0; j < 3; j++) {
      o.add(bx(1.6 - j * .3, .45, .9, '#ffffff', j * 1.1 - 1.1, j % 2 * .2, 0));
    }
    o.position.copy(V(d).multiplyScalar(13.2));
    o.quaternion.setFromUnitVectors(up, V(d));
    g.add(o);
  }
  return g;
}
// gira o planeta ate a missao atual
function gFocus() {
  if (!GL.pl && !GL.sc) {
    return;
  }
  const d = posicaoJogador();
  GL.tq = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...d), new THREE.Vector3(0, 0, 1));
  GL.vx = GL.vy = 0;
}
// onde o personagem esta no planeta (ultima posicao salva ou a missao atual)
function posicaoJogador() {
  if (!GL.pd) {
    const c = cur(), ci = c ? RG.findIndex(r => r.id == c.r) : 7;
    GL.pd = S.pos || (c ? PD(ci, c.id.slice(-1) - 1) : RD[7]);
  }
  return GL.pd;
}
// pinos e nomes das regioes que ficam por cima do planeta
function pinsHtml() {
  const c = cur(), f = a => a.map(x => x.toFixed(4)).join(',');
  let h = '';
  RG.forEach((r, i) => {
    const u = unl(i);
    h += `<button class='gl ${u ? '' : 'lk'}' data-act='region' data-id='${r.id}' data-d='${f(RD[i])}' data-h='14.6'>${u ? '' : I('lock', 14) + ' '}${r.n}</button>`;
    r.ms.forEach((m, k) => {
      const d = S.done[m.id], isc = c && c.id == m.id, b = k == 2, ic = d ? I('ok', 20) : !u ? I('lock', 16) : b ? I('star', 20) : k + 1;
      h += `<button class='gp ${d ? 'done' : !u ? 'lk' : isc ? 'cur' : ''} ${b ? 'boss' : ''}' data-act='mission' data-id='${m.id}' data-d='${f(PD(i, k))}' data-h='11.4' title='${esc(m.title)}' aria-label='${esc(m.title)}'>${ic}</button>`;
    });
  });
  return h + `<div class='gpl' data-d='${f(posicaoJogador())}' data-h='10.2'><div class='gpl-fl'>${chr(S.color, 104)}</div></div>`;
}
// liga o three.js, o arrastar para girar, o zoom e o loop de desenho
function gInit() {
  const cv = $('#gl'), box = $('#mv');
  if (!cv) {
    return;
  }
  if (typeof THREE === 'undefined') {
    box.insertAdjacentHTML('beforeend', `<p class='gerr'>Não foi possível carregar o motor 3D.</p>`);
    return;
  }
  const T = THREE;
  if (GL.raf) {
    cancelAnimationFrame(GL.raf);
  }
  if (GL.r) {
    GL.r.dispose();
    GL.r.forceContextLoss();
  }
  if (!GL.sc) {
    GL.sc = new T.Scene();
    GL.pl = gBuild();
    const dl = new T.DirectionalLight(0xffffff, .85);
    dl.position.set(8, 12, 16);
    GL.sc.add(GL.pl, new T.AmbientLight(0xffffff, .78), dl);
    gFocus();
    GL.pl.quaternion.copy(GL.tq);
    GL.tq = null;
  }
  GL.fg.forEach((m, i) => m.visible = !unl(i));
  const r = GL.r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: false }), cm = new T.PerspectiveCamera(38, 1, .1, 200), v = new T.Vector3(), els = [...box.querySelectorAll('[data-d]')].map(el => ({ el, d: el.dataset.d.split(',').map(Number), h: +el.dataset.h, dyn: el.classList.contains('gpl') }));
  const rs = () => {
    const W = box.clientWidth, H = box.clientHeight, k = Math.max(3, Math.round(Math.min(W, H) / 190));
    r.setSize(Math.ceil(W / k), Math.ceil(H / k), false);
    cm.aspect = W / H;
    cm.updateProjectionMatrix();
    GL.base = 10 / Math.sin(19 * Math.PI / 180) * 1.12 / Math.min(1, W / H);
  };
  rs();
  onresize = rs;
  // refaz o tamanho sempre que a area do mapa mudar (corrige o mapa em branco ao voltar para a home)
  if (GL.ro) {
    GL.ro.disconnect();
  }
  GL.ro = new ResizeObserver(rs);
  GL.ro.observe(box);
  requestAnimationFrame(rs);
  const rot = (dx, dy) => GL.pl.quaternion.premultiply(new T.Quaternion().setFromEuler(new T.Euler(dy, dx, 0))), gp = new Map(), zm = k => GL.z = Math.min(1.3, Math.max(.55, GL.z * k));
  let pdist = 0;
  box.onpointerdown = e => {
    gp.set(e.pointerId, [e.clientX, e.clientY]);
    GL.vx = GL.vy = 0;
    GL.tq = null;
    drag = 0;
    const p = [...gp.values()];
    pdist = p.length > 1 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0;
  };
  onpointermove = e => {
    if (!gp.has(e.pointerId)) {
      return;
    }
    const o = gp.get(e.pointerId), n = [e.clientX, e.clientY];
    gp.set(e.pointerId, n);
    if (gp.size == 1) {
      const dx = n[0] - o[0], dy = n[1] - o[1];
      drag += Math.abs(dx) + Math.abs(dy);
      rot(dx * .006, dy * .006);
      GL.vx = dx * .0016;
      GL.vy = dy * .0016;
    }
    else {
      const p = [...gp.values()], d = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]);
      if (pdist) {
        zm(pdist / d);
      }
      pdist = d;
      drag = 99;
    }
  };
  onpointerup = onpointercancel = e => {
    gp.delete(e.pointerId);
    pdist = 0;
  };
  box.onwheel = e => {
    e.preventDefault();
    zm(e.deltaY > 0 ? 1.08 : .92);
  };
  // clique no planeta: o personagem anda ate o ponto clicado
  box.onclick = e => {
    if (e.target.closest('.gp,.gl,.gpl')) {
      return;
    }
    const rc = box.getBoundingClientRect(), th = Math.tan(19 * Math.PI / 180);
    const dir = new T.Vector3(((e.clientX - rc.left) / rc.width * 2 - 1) * th * cm.aspect, (1 - (e.clientY - rc.top) / rc.height * 2) * th, -1).normalize();
    const o = new T.Vector3(0, 0, cm.position.z), b = o.dot(dir), disc = b * b - (o.lengthSq() - 100);
    if (disc < 0) {
      return;
    }
    const hit = o.addScaledVector(dir, -b - Math.sqrt(disc)).applyQuaternion(GL.pl.quaternion.clone().invert()).normalize();
    const u = [hit.x, hit.y, hit.z];
    if (GL.rad(u) < 9.9) {
      toast('Não dá para andar na água');
      return;
    }
    GL.alvo = u;
  };
  const loop = () => {
    GL.raf = requestAnimationFrame(loop);
    if (!$('#gl')) {
      cancelAnimationFrame(GL.raf);
      return;
    }
    if (GL.tq) {
      GL.pl.quaternion.slerp(GL.tq, .12);
      if (GL.pl.quaternion.angleTo(GL.tq) < .002) {
        GL.tq = null;
      }
    }
    else if (Math.abs(GL.vx) + Math.abs(GL.vy) > 1e-4) {
      rot(GL.vx, GL.vy);
      GL.vx *= .94;
      GL.vy *= .94;
    }
    // anda ate o ponto clicado, em linha reta sobre a superficie
    const agora = performance.now(), dt = Math.min(.05, (agora - (GL.t0 || agora)) / 1000);
    GL.t0 = agora;
    if (GL.alvo) {
      const pv = new T.Vector3(...GL.pd), av = new T.Vector3(...GL.alvo), ang = pv.angleTo(av), passo = .7 * dt;
      if (ang <= passo) {
        GL.pd = GL.alvo;
        GL.alvo = null;
        S.pos = GL.pd.map(x => +x.toFixed(4));
        Svc.set(S);
      }
      else {
        pv.applyQuaternion(new T.Quaternion().slerp(new T.Quaternion().setFromUnitVectors(pv, av), passo / ang));
        GL.pd = [pv.x, pv.y, pv.z];
      }
    }
    cm.position.z = GL.base * GL.z;
    cm.updateMatrixWorld();
    GL.pl.updateMatrixWorld();
    r.render(GL.sc, cm);
    const W = box.clientWidth, H = box.clientHeight;
    els.forEach(e => {
      v.set(...(e.dyn ? GL.pd : e.d)).multiplyScalar(e.dyn ? GL.rad(GL.pd) + .1 : e.h).applyMatrix4(GL.pl.matrixWorld);
      const vis = v.z > 100 / cm.position.z + .3;
      e.el.style.display = vis ? '' : 'none';
      if (vis) {
        v.project(cm);
        const sx = (v.x + 1) / 2 * W;
        e.el.style.transform = `translate(${sx}px,${(1 - v.y) / 2 * H}px) translate(-50%,-50%)`;
        if (e.dyn) {
          if (GL.alvo && Math.abs(sx - (e.px ?? sx)) > .2) {
            e.fx = sx > e.px ? 1 : -1;
          }
          e.px = sx;
          e.el.querySelector('.sp').classList.toggle('wk', !!GL.alvo);
          e.el.firstElementChild.style.transform = `scaleX(${e.fx || 1})`;
        }
      }
    });
  };
  loop();
}
// evita clicar sem querer depois de arrastar o planeta
document.addEventListener('click', e => {
  if (drag > 8 && e.target.closest('#mv')) {
    e.stopPropagation();
    e.preventDefault();
    drag = 0;
  }
}, true);
