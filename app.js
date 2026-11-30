const LADDER = ['Conviction', 'Avis', 'Intention', 'Temps', 'Argent'];
const AXES = ['Pourquoi', 'Client', 'Différence', 'Preuve', 'Produit', 'Solidité'];
const BASE_MONTHLY = 250;
const CATS = [
  { id: 'socle', label: `Socle (${BASE_MONTHLY} €/mois)`, color: 'var(--ink)' },
  { id: 'base', color: 'var(--c1)' },
  { id: 'cadrage', label: 'Cadrage et positionnement', color: 'var(--c5)' },
  { id: 'produit', label: 'Produit et partenaires', color: 'var(--c2)' },
  { id: 'secu', label: 'Sécurité et garde-fous', color: 'var(--c3)' },
  { id: 'cap', label: 'Financement et rythme', color: 'var(--c4)' },
];
const SCALE = 15000;

const QUESTIONS = [
  { id: 'why', cat: 'cadrage', phase: 'Votre histoire', title: "Qu'est-ce qui, dans votre vie, vous a amené à ce projet ?", choices: [
    { label: "Je l'ai vécu : ce problème m'a coûté", cost: 0, axis: { Pourquoi: 100 }, say: 'La meilleure origine. Votre histoire sera votre premier argument de vente.' },
    { label: "Je l'ai vu de près, chez mes clients ou mon employeur", cost: 150, axis: { Pourquoi: 85 }, say: 'Précieux : vous parlerez leur langue. Reste à vérifier qu’ils paieront.' },
    { label: "Je l'ai repéré : le marché est là", cost: 450, axis: { Pourquoi: 55 }, say: 'Bien vu. Il faudra trouver des gens qui ont vraiment le problème, pas seulement un marché.' },
    { label: "J'ai envie d'entreprendre, le sujet est venu ensuite", cost: 850, axis: { Pourquoi: 30 }, say: 'Honnête. On commencera par chercher un problème qui vaut la peine d’être résolu.' },
  ] },
  { id: 'client', cat: 'cadrage', phase: 'Votre histoire', title: 'Votre premier client, vous pourriez lui donner un prénom ?', choices: [
    { label: "Oui, et j'ai son numéro", cost: 0, axis: { Client: 100 }, say: 'Parfait : on l’appelle cette semaine.' },
    { label: 'Je vois le profil, sans nom précis', cost: 250, axis: { Client: 60 }, say: 'Bon début. On va lui trouver un nom, puis vingt.' },
    { label: 'Tout le monde peut en avoir besoin', cost: 750, axis: { Client: 15 }, say: "Quand c'est pour tout le monde, ce n'est pour personne. On choisira le premier qui paiera." },
  ] },
  { id: 'alt', cat: 'cadrage', phase: 'Votre histoire', title: "Aujourd'hui, sans vous, comment ce client s'en sort-il ?", choices: [
    { label: 'Il bricole (Excel, un cahier, un prestataire) et ça lui coûte', cost: 0, axis: { Client: 100 }, say: 'Le meilleur signe : il paie déjà ce problème, en temps ou en argent.' },
    { label: 'Il a une solution, mais elle le frustre', cost: 150, axis: { Client: 70 }, say: 'Bien. Il faudra être nettement meilleur sur ce qui le frustre, pas un peu meilleur partout.' },
    { label: "Il ne sait pas encore qu'il a un problème", cost: 750, axis: { Client: 30 }, say: "Le plus difficile : il faudra d'abord lui faire découvrir le problème. C'est long et cher." },
  ] },
  { id: 'refuse', cat: 'cadrage', phase: 'Votre différence', title: 'Que font tous vos concurrents… que vous refusez de faire ?', choices: [
    { label: "Je sais précisément ce que j'élimine", cost: 0, axis: { Différence: 100 }, say: 'Rare et précieux : renoncer, c’est ce qui rend une offre lisible.' },
    { label: "Je n'ai pas de concurrent", cost: 150, axis: { Différence: 40 }, say: "Il y en a toujours un : souvent Excel, un cahier, ou ne rien faire. C'est lui qu'il faut battre." },
    { label: 'Je veux tout faire, en mieux', cost: 450, axis: { Différence: 25 }, say: "C'est le chemin le plus cher. On choisira ce que vous faites mieux que tout le monde, et ce que vous laissez." },
  ] },
  { id: 'create', cat: 'cadrage', phase: 'Votre différence', title: "Qu'offrez-vous que personne n'offre ?", choices: [
    { label: 'Une chose précise, que mes clients citent d’eux-mêmes', cost: 0, axis: { Différence: 100 }, say: "C'est votre océan bleu. On construit tout autour." },
    { label: "Une chose précise, que je n'ai pas encore testée", cost: 150, axis: { Différence: 70 }, say: 'Prometteur. On la teste avant de la construire.' },
    { label: 'Plusieurs petites améliorations', cost: 450, axis: { Différence: 35 }, say: 'Dix petits « mieux » ne font pas une raison de changer. On cherche la chose qui fait basculer.' },
    { label: 'Un prix plus bas', cost: 650, axis: { Différence: 20 }, say: 'Le prix bas est la différence la plus facile à copier. On en cherche une plus solide.' },
  ] },
  { id: 'one', cat: 'cadrage', phase: 'Votre différence', title: "Si votre produit n'avait qu'une seule fonctionnalité, vous sauriez laquelle ?", choices: [
    { label: 'Oui, en une phrase', cost: 0, axis: { Différence: 100 }, say: 'Parfait, on part de là.' },
    { label: "J'hésite entre deux ou trois", cost: 150, axis: { Différence: 60 }, say: 'Normal. Vos clients vont trancher pour vous.' },
    { label: 'Elles sont toutes indispensables', cost: 450, axis: { Différence: 20 }, say: 'Elles le sont peut-être… on laissera vos clients choisir. Souvent, ils en utilisent trois.' },
  ] },
  { id: 'proof', cat: 'base', phase: 'Vos preuves', title: "Qu'est-ce qui prouve aujourd'hui que votre idée est bonne ?", choices: [
    { label: "Je pense que c'est une bonne idée", cost: 2500, proof: 0, say: "C'est là que tout commence. Une conviction n'est pas encore une preuve : on va la confronter." },
    { label: 'Mes proches adorent', cost: 2000, proof: 1, say: 'Les proches sont bienveillants, et ne paieront pas. On va chercher des inconnus.' },
    { label: "Des inconnus disent qu'ils l'achèteraient", cost: 1500, proof: 2, say: "Une intention, c'est encourageant. On va la transformer en engagement." },
    { label: 'Des inconnus ont accepté une démo ou demandé un accès anticipé', cost: 1000, proof: 3, say: 'Ils vous ont donné leur temps. Prochaine marche : leur argent.' },
    { label: "Quelqu'un a déjà payé ou précommandé", cost: 0, proof: 4, say: "C'est la meilleure preuve qui existe. On passe à la suite." },
  ] },
  { id: 'test', cat: 'cadrage', phase: 'Vos preuves', title: 'Vous avez 1 000 € et 15 jours pour prouver que quelqu’un paiera. Vous faites quoi ?', choices: [
    { label: "Je fais une page avec un prix et je l'envoie à ma cible", cost: 0, axis: { Preuve: 100 }, say: 'Exactement notre réflexe.' },
    { label: 'Je vais voir 20 clients potentiels', cost: 100, axis: { Preuve: 95 }, say: 'Excellent. On vous aide à poser les questions qui ne biaisent pas les réponses.' },
    { label: 'Je ne sais pas encore', cost: 350, axis: { Preuve: 40 }, say: "C'est précisément notre métier." },
    { label: 'Je code un prototype', cost: 600, axis: { Preuve: 25 }, say: "Tentant, et c'est le piège le plus courant : on vérifie d'abord, on code ensuite." },
  ] },
  { id: 'product', cat: 'produit', phase: 'Votre produit', title: 'Votre produit aujourd’hui ?', choices: [
    { label: 'Rien encore', cost: 300, stage: 0, axis: { Produit: 10 }, say: 'Parfait, on part propre.' },
    { label: 'Une maquette ou une présentation', cost: 0, stage: 0, axis: { Produit: 30 }, say: "C'est souvent tout ce qu'il faut pour vendre une première fois." },
    { label: "Un prototype codé avec l'IA", cost: 700, stage: 1, axis: { Produit: 50 }, say: "Classique. On le remet d'aplomb avant d'aller plus loin." },
    { label: 'En ligne, avec des utilisateurs', cost: 450, stage: 2, axis: { Produit: 75 }, say: 'Belle étape. On mesure ce qui sert vraiment, on retire le reste.' },
    { label: 'Des clients qui paient', cost: 200, stage: 3, axis: { Produit: 100 }, say: 'Bravo. Place à la croissance, sans casse.' },
  ] },
  { id: 'partners', cat: 'produit', phase: 'Votre produit', title: 'Un partenaire ou une certification conditionne-t-il votre lancement ?', hint: 'Hébergement de données de santé (HDS), agrément, éditeur métier, place de marché, banque…', choices: [
    { label: 'Non, rien ne me bloque', cost: 0, axis: { Solidité: 100 }, say: 'Tant mieux : vous maîtrisez votre calendrier.' },
    { label: 'Oui, et je sais exactement quoi faire', cost: 350, axis: { Solidité: 75 }, say: 'Bien. On l’intègre au plan dès le premier jour.' },
    { label: 'Je ne sais pas', cost: 650, axis: { Solidité: 45 }, say: 'À vérifier tout de suite : mieux vaut le savoir avant de coder qu’après.' },
    { label: "Oui, et c'est encore flou", cost: 1050, axis: { Solidité: 30 }, say: "C'est souvent ce qui décide du calendrier. On le clarifie en premier." },
  ] },
  { id: 'sec', cat: 'secu', phase: 'Votre produit', title: 'Un gros client vous envoie demain son questionnaire de sécurité. Vous…', choices: [
    { label: '…le remplissez tranquillement', cost: 0, axis: { Solidité: 100 }, say: 'Rare, et c’est un vrai argument commercial.' },
    { label: '…bricolez une réponse', cost: 600, axis: { Solidité: 55 }, say: "Comme la plupart. C'est réparable vite." },
    { label: '…découvrez que ça existe', cost: 1350, axis: { Solidité: 15 }, say: "Rien de grave : c'est l'une de nos spécialités." },
  ] },
  { id: 'goal', cat: 'cap', phase: 'Vos moyens', title: 'À terme, vous voulez…', choices: [
    { label: 'Je ne sais pas encore', cost: 0, say: 'Normal à ce stade. Vos premiers clients vous aideront à choisir.' },
    { label: 'Garder mon entreprise et la faire grandir', cost: 250, say: 'Un très bon choix : on construit pour la rentabilité.' },
    { label: 'Lever des fonds', cost: 750, say: 'On prépare ce que les investisseurs regardent, et on vous présente à notre réseau.' },
  ] },
  { id: 'funding', cat: 'cap', phase: 'Vos moyens', title: 'Comment financez-vous les prochains mois ?', choices: [
    { label: 'Mes fonds propres ou mes revenus', cost: 0, say: 'Vous gardez la main : on construit pour être rentable vite.' },
    { label: "Prêt d'honneur, BPI ou subvention", cost: 150, say: 'Bien joué. On s’assure que chaque euro serve une preuve.' },
    { label: 'Des investisseurs sont déjà entrés', cost: 350, say: 'On prépare aussi ce qu’ils attendent : des chiffres, réguliers.' },
    { label: 'Rien encore', cost: 550, say: 'On vous aide à monter le financement : prêts d’honneur, BPI, puis notre réseau.' },
  ] },
  { id: 'time', cat: 'cap', phase: 'Vos moyens', title: 'Combien de temps y consacrez-vous ?', choices: [
    { label: 'Plein temps', cost: 0, months: 4, say: 'Le rythme idéal pour avancer vite. Le prix est étalé sur 4 mois, à ajuster.' },
    { label: "À côté d'un emploi", cost: 300, months: 6, say: 'Faisable. On découpe en étapes courtes, étalées sur 6 mois.' },
    { label: 'Une équipe y travaille déjà', cost: 600, months: 4, say: 'On s’intègre à votre équipe, avec ses outils.' },
  ] },
];
QUESTIONS.forEach((q) => q.choices.sort((x, y) => x.cost - y.cost));

const $ = (id) => document.getElementById(id);
const API = document.querySelector('meta[name=sopial-api]')?.content || (location.hostname === 'localhost' ? '/api/candidature' : '');
const answers = {};
let idx = 0;
let months = 5;
let monthsTouched = false;
let preview = null;

const choiceOf = (ans, id) => {
  const q = QUESTIONS.find((x) => x.id === id);
  return ans[id] === undefined ? null : q.choices[ans[id]];
};
const euros = (n) => `${Math.round(n).toLocaleString('fr-FR')} €`;

function compute(ans) {
  const c = (id) => choiceOf(ans, id);
  const proof = c('proof');
  const product = c('product');
  const paying = product?.stage === 3 || (proof?.proof === 4 && product?.stage >= 2);
  const parts = Object.fromEntries(CATS.map((k) => [k.id, 0]));
  for (const q of QUESTIONS) {
    const ch = c(q.id);
    if (ch) parts[q.cat] += q.id === 'proof' && paying ? 1000 : ch.cost;
  }
  parts.socle = BASE_MONTHLY * months;
  const total = Object.values(parts).reduce((a, b) => a + b, 0);

  const axis = Object.fromEntries(AXES.map((a) => [a, []]));
  for (const q of QUESTIONS) {
    const ch = c(q.id);
    if (ch?.axis) for (const [k, v] of Object.entries(ch.axis)) axis[k].push(v);
  }
  if (proof) axis.Preuve.push(proof.proof * 25);
  const values = AXES.map((a) => (axis[a].length ? axis[a].reduce((x, y) => x + y, 0) / axis[a].length : 0));

  let next = 'Répondez aux questions : il s’affiche ici.';
  if (proof && product) {
    if (paying) next = c('goal')?.label === 'Lever des fonds'
      ? "Un audit investisseur : voir votre projet comme le verra la personne qui signe le chèque."
      : 'Un audit de sécurité et de stabilité, puis un premier canal d’acquisition mesuré.';
    else if (product.stage >= 2) next = 'Mesurer ce que vos utilisateurs utilisent vraiment, puis leur demander de payer.';
    else if (proof.proof >= 3 && ['Je ne sais pas', "Oui, et c'est encore flou"].includes(c('partners')?.label)) next = 'Clarifier le partenaire ou la certification qui conditionne votre lancement : délais, coût, interlocuteur.';
    else if (proof.proof <= 2) next = 'Cette semaine : une page avec un prix, envoyée à 20 inconnus de votre cible.';
    else next = 'Transformer ces démos en précommandes : une offre, un prix, une date.';
  }
  return { parts, total, values, paying, program: paying ? 'Accélérer' : 'Lancer', next, proof: proof?.proof ?? null };
}

/* ---------- questions : toutes rendues d'avance, empilées, pour une hauteur fixe ---------- */
const qstack = $('qstack');
QUESTIONS.forEach((q, qi) => {
  const p = document.createElement('div');
  p.className = 'qpanel';
  p.innerHTML = `
    <p class="q-meta">Question ${qi + 1} sur ${QUESTIONS.length}<span class="phase">${q.phase}</span></p>
    <h3 class="q-title"></h3>${q.hint ? '<p class="q-hint"></p>' : ''}
    <div class="choices" role="group"></div>
    <div class="reading"><div class="r-stack"><p class="r r-empty">Choisissez une réponse : notre lecture s'affiche ici.</p></div></div>`;
  p.querySelector('.q-title').textContent = q.title;
  if (q.hint) p.querySelector('.q-hint').textContent = q.hint;
  p.querySelector('.choices').setAttribute('aria-label', q.title);
  const box = p.querySelector('.choices');
  const rs = p.querySelector('.r-stack');
  q.choices.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice';
    b.innerHTML = `<kbd>${'ABCDE'[i]}</kbd><span class="lbl"></span><em class="delta"></em>`;
    b.querySelector('.lbl').textContent = c.label;
    b.addEventListener('click', () => choose(qi, i));
    b.addEventListener('pointerenter', () => { preview = { id: q.id, i }; paint(); });
    b.addEventListener('pointerleave', () => { preview = null; paint(); });
    b.addEventListener('focus', () => { preview = { id: q.id, i }; paint(); });
    b.addEventListener('blur', () => { preview = null; paint(); });
    box.appendChild(b);
    const r = document.createElement('p');
    r.className = 'r';
    r.innerHTML = '<b>Notre lecture</b><span></span>';
    r.querySelector('span').textContent = c.say;
    rs.appendChild(r);
  });
  qstack.appendChild(p);
});
const panels = [...qstack.children];

const chips = $('chips');
QUESTIONS.forEach((q, qi) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.textContent = qi + 1;
  b.title = q.title;
  b.addEventListener('click', () => go(qi));
  chips.appendChild(b);
});

function go(i) {
  idx = Math.max(0, Math.min(QUESTIONS.length - 1, i));
  preview = null;
  paint();
}

function choose(qi, i) {
  const q = QUESTIONS[qi];
  const before = compute(answers).total;
  answers[q.id] = i;
  if (q.id === 'time' && !monthsTouched) { months = q.choices[i].months; $('months').value = months; }
  const after = compute(answers).total;
  if (after !== before) flash(after - before);
  preview = null;
  paint();
}

/* ---------- panneau en direct ---------- */
let shownPrice = BASE_MONTHLY;
let priceAnim = null;
function animatePrice(target) {
  cancelAnimationFrame(priceAnim);
  const from = shownPrice;
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / 450);
    shownPrice = from + (target - from) * (1 - (1 - k) ** 3);
    $('monthly').textContent = euros(Math.round(shownPrice / 10) * 10);
    if (k < 1) priceAnim = requestAnimationFrame(step);
  };
  priceAnim = requestAnimationFrame(step);
}

function flash(delta) {
  const el = $('flash');
  el.textContent = `${delta > 0 ? '+' : '−'} ${euros(Math.abs(delta))}`;
  el.className = `delta-flash ${delta > 0 ? 'up' : 'down'}`;
  void el.offsetWidth;
  el.classList.add('go');
}

const legend = $('legend');
CATS.forEach((c) => {
  const li = document.createElement('li');
  li.dataset.cat = c.id;
  li.innerHTML = `<i style="background:${c.color}"></i><span class="lg-l"></span><span class="lg-v"></span>`;
  legend.appendChild(li);
});
const gauge = $('gauge');
CATS.forEach((c) => {
  const s = document.createElement('span');
  s.style.background = c.color;
  s.dataset.cat = c.id;
  gauge.appendChild(s);
});

const monthly = (total) => Math.round(total / months / 10) * 10;

function paint() {
  const d = compute(answers);
  const pv = preview ? compute({ ...answers, [preview.id]: preview.i }) : null;

  panels.forEach((p, i) => {
    p.classList.toggle('on', i === idx);
    p.setAttribute('aria-hidden', String(i !== idx));
    p.inert = i !== idx;
    const q = QUESTIONS[i];
    const chosen = answers[q.id];
    p.querySelectorAll('.choice').forEach((b, j) => {
      b.setAttribute('aria-pressed', String(chosen === j));
      const delta = compute({ ...answers, [q.id]: j }).total - d.total;
      const em = b.querySelector('.delta');
      em.textContent = chosen === j ? 'actuel' : `${delta < 0 ? '−' : '+'} ${euros(Math.abs(delta))}`;
      em.className = `delta ${delta > 0 ? 'up' : delta < 0 ? 'down' : ''}`;
    });
    p.querySelectorAll('.r').forEach((r, j) => r.classList.toggle('on', chosen === undefined ? j === 0 : j === chosen + 1));
  });
  [...chips.children].forEach((c, i) => {
    c.classList.toggle('done', answers[QUESTIONS[i].id] !== undefined);
    c.classList.toggle('cur', i === idx);
    c.setAttribute('aria-current', i === idx ? 'step' : 'false');
  });
  const answered = Object.keys(answers).length;
  $('prev').disabled = idx === 0;
  const last = idx === QUESTIONS.length - 1;
  $('next').textContent = last ? (answered === QUESTIONS.length ? 'Envoyer ma candidature ↓' : `Il reste ${QUESTIONS.length - answered} question${QUESTIONS.length - answered > 1 ? 's' : ''}`) : 'Suivante →';

  $('prog').textContent = d.program;
  $('prog').className = `tag ${d.paying ? 'tag-b' : ''}`;
  $('mini-prog').textContent = d.program;
  animatePrice(monthly(d.total));
  $('mini-price').textContent = `${euros(monthly(d.total))}/mois`;
  $('total').textContent = `Soit ${euros(d.total)} au total, sur ${months} mois.`;
  $('months-out').textContent = `${months} mois`;

  let x = 0;
  [...gauge.children].forEach((s) => {
    const w = (d.parts[s.dataset.cat] / SCALE) * 100;
    s.style.left = `${x}%`;
    s.style.width = `${w}%`;
    x += w;
  });
  const ghost = $('ghost');
  ghost.style.width = pv ? `${Math.min(100, (pv.total / SCALE) * 100)}%` : '0';
  ghost.classList.toggle('on', !!pv && pv.total !== d.total);
  [...legend.children].forEach((li) => {
    const c = CATS.find((k) => k.id === li.dataset.cat);
    li.querySelector('.lg-l').textContent = c.id === 'base' ? (d.paying ? 'Plan de croissance mesuré' : 'Confrontation au marché') : c.label;
    const v = d.parts[c.id];
    const pvv = pv?.parts[c.id];
    li.querySelector('.lg-v').textContent = pv && pvv !== v ? `${euros(v)} → ${euros(pvv)}` : euros(v);
    li.classList.toggle('zero', !v && !(pv && pvv));
    li.classList.toggle('changing', !!pv && pvv !== v);
  });
  $('next-step').textContent = d.next;
  radarTarget = d.values;
  radarGhost = pv ? pv.values : null;
  kickRadar();
}

/* ---------- radar ---------- */
const svg = $('radar');
const NS = 'http://www.w3.org/2000/svg';
const CX = 170, CY = 150, R = 100;
const pt = (i, v) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length;
  return [CX + Math.cos(a) * R * (v / 100), CY + Math.sin(a) * R * (v / 100)];
};
const poly = (vals) => vals.map((v, i) => pt(i, v).map((n) => n.toFixed(1)).join(',')).join(' ');
const el = (tag, attrs) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  svg.appendChild(e);
  return e;
};
[25, 50, 75, 100].forEach((r) => el('polygon', { points: poly(AXES.map(() => r)), class: 'rg' }));
AXES.forEach((a, i) => {
  const [x, y] = pt(i, 100);
  el('line', { x1: CX, y1: CY, x2: x, y2: y, class: 'ra' });
  const [lx, ly] = pt(i, 122);
  const t = el('text', { x: lx, y: ly + 4, class: 'rl', 'text-anchor': Math.abs(lx - CX) < 5 ? 'middle' : lx > CX ? 'start' : 'end' });
  t.textContent = a;
});
const ghostPoly = el('polygon', { points: poly(AXES.map(() => 0)), class: 'rghost' });
const shape = el('polygon', { points: poly(AXES.map(() => 0)), class: 'rshape' });
const dots = AXES.map(() => el('circle', { r: 3.5, cx: CX, cy: CY, class: 'rdot' }));

let radarCur = AXES.map(() => 0);
let radarTarget = AXES.map(() => 0);
let radarGhost = null;
let radarRaf = null;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function kickRadar() {
  ghostPoly.setAttribute('points', poly(radarGhost ?? radarCur));
  ghostPoly.classList.toggle('on', !!radarGhost);
  if (radarRaf) return;
  const step = () => {
    let moving = false;
    radarCur = radarCur.map((v, i) => {
      const n = reduced ? radarTarget[i] : v + (radarTarget[i] - v) * 0.16;
      if (Math.abs(radarTarget[i] - n) > 0.3) moving = true;
      return moving ? n : radarTarget[i];
    });
    shape.setAttribute('points', poly(radarCur));
    dots.forEach((d, i) => { const [x, y] = pt(i, radarCur[i]); d.setAttribute('cx', x); d.setAttribute('cy', y); });
    radarRaf = moving ? requestAnimationFrame(step) : null;
  };
  radarRaf = requestAnimationFrame(step);
}

/* ---------- navigation ---------- */
$('months').addEventListener('input', (e) => { months = Number(e.target.value); monthsTouched = true; paint(); });
$('prev').addEventListener('click', () => go(idx - 1));
$('next').addEventListener('click', () => {
  if (idx < QUESTIONS.length - 1) return go(idx + 1);
  const missing = QUESTIONS.findIndex((q) => answers[q.id] === undefined);
  if (missing >= 0) return go(missing);
  $('apply').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
  const r = qstack.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  const i = 'abcde'.indexOf(e.key.toLowerCase());
  if (i >= 0 && i < QUESTIONS[idx].choices.length) choose(idx, i);
  if (e.key === 'ArrowRight') go(idx + 1);
  if (e.key === 'ArrowLeft') go(idx - 1);
});
paint();

/* ---------- candidature ---------- */
$('apply').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type=submit]');
  const msg = $('apply-msg');
  const missing = QUESTIONS.findIndex((q) => answers[q.id] === undefined);
  if (missing >= 0) {
    msg.className = 'form-msg err';
    msg.textContent = `Il reste des questions au diagnostic : on vous y ramène (question ${missing + 1}).`;
    go(missing);
    $('diagnostic').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  const f = new FormData(form);
  const d = compute(answers);
  const payload = {
    contact: { nom: f.get('nom'), email: f.get('email'), projet: f.get('projet'), pitch: f.get('pitch') },
    diagnostic: { programme: d.program, preuve: LADDER[d.proof], prochainPas: d.next, total: d.total, mois: months, mensuel: monthly(d.total), detail: d.parts, profil: Object.fromEntries(AXES.map((a, i) => [a, Math.round(d.values[i])])) },
    reponses: QUESTIONS.map((q) => ({ question: q.title, reponse: choiceOf(answers, q.id)?.label ?? null })),
  };
  btn.disabled = true;
  msg.className = 'form-msg';
  msg.textContent = 'Envoi…';
  try {
    if (!API) throw new Error('no-api');
    const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!res.ok) throw new Error(String(res.status));
    form.querySelectorAll('input, textarea').forEach((x) => { x.disabled = true; });
    msg.className = 'form-msg ok';
    msg.textContent = 'Candidature reçue. On revient vers vous sous 48 h avec notre analyse.';
  } catch {
    btn.disabled = false;
    msg.className = 'form-msg err';
    msg.innerHTML = 'L’envoi direct n’est pas disponible pour le moment. <a class="mail-fallback" href="">Envoyer par email</a> : votre diagnostic est déjà rédigé.';
    msg.querySelector('a').href = mailto(payload);
  }
});

function mailto(p) {
  const d = p.diagnostic;
  const body = [
    `Nom : ${p.contact.nom}`, `Email : ${p.contact.email}`, `Projet : ${p.contact.projet}`, `En une phrase : ${p.contact.pitch}`, '',
    `Programme : ${d.programme} · preuve : ${d.preuve}`, `Estimation : ${d.mensuel} €/mois sur ${d.mois} mois (${d.total} € au total)`, `Prochain pas : ${d.prochainPas}`, '',
    ...p.reponses.map((r) => `- ${r.question}\n  → ${r.reponse}`),
  ].join('\n');
  return `mailto:axel.dhondt@sopial.fr?subject=${encodeURIComponent(`Candidature — ${p.contact.projet}`)}&body=${encodeURIComponent(body)}`;
}

const zones = [...document.querySelectorAll('.zone')];
const stage = $('track-stage');
const lists = [...stage.querySelectorAll('.track-list')];
function pickTrack(track) {
  zones.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.track === track)));
  zones[0].parentElement.classList.add('has-choice');
  lists.forEach((l) => { l.classList.toggle('on', l.dataset.track === track); l.inert = l.dataset.track !== track; });
  stage.classList.add('chosen');
  lightMetric(openMetric());
}
zones.forEach((z) => {
  z.addEventListener('click', () => pickTrack(z.dataset.track));
  z.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pickTrack(z.dataset.track); });
});
lists.forEach((l) => { l.inert = true; });
const proofs = $('proofs');
function lightMetric(m) {
  const track = document.querySelector('.track-list.on')?.dataset.track ?? null;
  proofs.classList.toggle('lit', !!(m || track));
  proofs.classList.toggle('typed', !m && !!track);
  proofs.querySelectorAll('li').forEach((li) => {
    li.classList.toggle('hl', li.dataset.metric === m);
    li.classList.toggle('typed', li.dataset.type === track);
  });
}
const openMetric = () => document.querySelector('.track-list.on .problem[open]')?.dataset.metric ?? null;
document.querySelectorAll('.problem').forEach((d) => {
  d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.problem[open]').forEach((o) => { if (o !== d) o.open = false; });
    lightMetric(openMetric());
  });
  d.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') lightMetric(d.dataset.metric); });
  d.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') lightMetric(openMetric()); });
});

const toTop = $('to-top');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > innerHeight * 0.8), { passive: true });
