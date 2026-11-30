const QUESTIONS = {
  q1: { title: "Qu'est-ce qui prouve aujourd'hui que votre idée est bonne ?", choices: [
    { label: 'Mes proches adorent', proof: 1, say: "C'est un bon début. Les proches sont gentils : on va chercher des inconnus." },
    { label: "Des inconnus disent qu'ils l'achèteraient", proof: 2, say: "Une intention, c'est encourageant. On va la transformer en engagement." },
    { label: 'Des inconnus ont accepté une démo ou demandé un accès', proof: 4, say: "Très bien : ils vous ont donné leur temps. Prochaine marche : leur argent." },
    { label: "Quelqu'un a déjà payé", proof: 5, say: "Bravo, c'est la meilleure preuve qui existe." },
  ] },
  q2: { title: 'Vous avez 1 000 € et 15 jours pour prouver que quelqu’un paie. Vous faites quoi ?', choices: [
    { label: 'Je code un prototype', say: "Tentant ! On ferait plutôt l'inverse : vérifier d'abord, coder ensuite." },
    { label: "Je fais une page avec un prix et je l'envoie à ma cible", say: 'Exactement notre réflexe.' },
    { label: 'Je vais voir 20 clients potentiels', say: 'Excellent. On vous aide à poser les bonnes questions.' },
    { label: 'Je ne sais pas encore', say: "C'est précisément notre métier." },
  ] },
  q3: { title: "Si votre produit n'avait qu'une seule fonctionnalité, vous sauriez laquelle ?", choices: [
    { label: 'Oui, en une phrase', say: 'Parfait, on part de là.' },
    { label: "J'hésite entre deux ou trois", say: 'Normal. La Confrontation va trancher pour vous.' },
    { label: 'Elles sont toutes indispensables', say: 'Elles le sont peut-être… on va laisser vos clients choisir.' },
  ] },
  q4: { title: 'Votre produit aujourd’hui ?', choices: [
    { label: 'Rien encore', live: false, say: 'Parfait, on part propre.' },
    { label: "Un prototype codé avec l'IA", live: false, say: "Classique et très bien. On le remet d'aplomb avant d'accélérer." },
    { label: 'En ligne, avec des utilisateurs', live: true, say: 'Belle étape. On le rend solide pour la suite.' },
    { label: 'Des clients qui paient', live: true, say: "Bravo. Place à l'accélération, sans casse." },
  ] },
  q5: { title: 'Un gros client vous envoie demain son questionnaire de sécurité. Vous…', choices: [
    { label: '…le remplissez tranquillement', sec: 3, say: 'Rare et précieux.' },
    { label: '…bricolez une réponse', sec: 2, say: "Comme la plupart. On s'en occupe." },
    { label: '…découvrez que ça existe', sec: 1, say: "Rien de grave : c'est notre spécialité." },
  ] },
  q6: { title: 'Qui vérifie ce qui est mis en ligne ?', choices: [
    { label: 'Des tests automatiques et une relecture', sec: 3, say: 'Vous êtes déjà bien équipé.' },
    { label: "Moi, quand j'ai le temps", sec: 2, say: 'On va vous rendre ce temps.' },
    { label: 'Personne, ça marche', sec: 1, say: "Pour l'instant ! On installe les garde-fous." },
  ] },
};

const answers = {};

function renderQuiz(el) {
  const id = el.dataset.q;
  const q = QUESTIONS[id];
  el.classList.add('card');
  el.innerHTML = `<h3>${q.title}</h3><div class="choices"></div><p class="feedback" aria-live="polite"></p>`;
  const box = el.querySelector('.choices');
  q.choices.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'choice';
    b.type = 'button';
    b.textContent = c.label;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      box.querySelectorAll('.choice').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      el.querySelector('.feedback').textContent = c.say;
      answers[id] = i;
      renderScore();
    });
    box.appendChild(b);
  });
}

function diagnose() {
  const pick = (id) => (answers[id] === undefined ? null : QUESTIONS[id].choices[answers[id]]);
  const proof = pick('q1')?.proof ?? null;
  const live = pick('q4')?.live ?? false;
  const s5 = pick('q5')?.sec, s6 = pick('q6')?.sec;
  const solidity = s5 || s6 ? (s5 ?? 0) + (s6 ?? 0) : null;
  let stage = 'confrontation', label = 'CONFRONTATION', next = 'Cette semaine, une page avec un prix, envoyée à 20 inconnus de votre cible.';
  if (proof === 5 || live) {
    stage = 'construction'; label = 'CONSTRUCTION';
    next = 'Un audit de sécurité et de stabilité, puis une première session de 2 semaines avec un objectif.';
    if (proof !== null && proof < 5 && live) label = 'CONSTRUCTION + CONFRONTATION EXPRESS';
  }
  return { stage, label, proof, solidity, next };
}

function renderScore() {
  const d = diagnose();
  document.getElementById('hud-proof').textContent = d.proof ?? '-';
  document.getElementById('score').innerHTML = `
    <div class="score-grid">
      <div class="score-cell"><span>Étape</span><b>${d.stage === 'construction' ? 'NIV. 2' : 'NIV. 1'}</b></div>
      <div class="score-cell"><span>Preuve</span><b>${d.proof ?? '-'}/5</b></div>
      <div class="score-cell"><span>Solidité</span><b>${d.solidity ?? '-'}/6</b></div>
    </div>
    <p><b>${d.label}</b></p>
    <p>Votre prochain pas : ${d.next}</p>`;
  renderStageTag();
}

const CONTACT = 'axel.dhondt@sopial.fr';
let chosenStage = null;

function goToAnalyse(stage) {
  chosenStage = stage;
  renderStageTag();
  document.getElementById('diagnostic').scrollIntoView({ behavior: 'smooth' });
}

function renderStageTag() {
  const s = chosenStage ?? diagnose().stage;
  document.getElementById('analyse-stage').textContent = `ANALYSE ${s.toUpperCase()}`;
}

function buildMail(form) {
  const d = diagnose();
  const f = new FormData(form);
  const lines = Object.entries(answers).map(([id, i]) => `- ${QUESTIONS[id].title}\n  → ${QUESTIONS[id].choices[i].label}`);
  const body = [
    `Nom : ${f.get('nom')}`, `Email : ${f.get('email')}`, `Projet : ${f.get('projet')}`, `En une phrase : ${f.get('pitch')}`, '',
    `Étape visée : ${(chosenStage ?? d.stage).toUpperCase()}`, `Diagnostic : ${d.label} · preuve ${d.proof ?? '-'}/5 · solidité ${d.solidity ?? '-'}/6`, '',
    'Réponses :', ...(lines.length ? lines : ['(aucune)']),
  ].join('\n');
  return `mailto:${CONTACT}?subject=${encodeURIComponent(`Analyse — ${f.get('projet')}`)}&body=${encodeURIComponent(body)}`;
}

document.querySelectorAll('.quiz').forEach(renderQuiz);
document.querySelectorAll('.coin[data-stage]').forEach((b) => b.addEventListener('click', () => goToAnalyse(b.dataset.stage)));
document.getElementById('analyse').addEventListener('submit', (e) => {
  e.preventDefault();
  location.href = buildMail(e.target);
  const msg = document.getElementById('analyse-msg');
  msg.textContent = 'Votre messagerie s’ouvre avec tout pré-rempli : il ne reste qu’à envoyer. On revient vers vous sous 48 h.';
  msg.hidden = false;
});
document.getElementById('notify').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('notify-email').value;
  location.href = `mailto:${CONTACT}?subject=${encodeURIComponent('Me prévenir : niveaux 3 et 4')}&body=${encodeURIComponent(`Prévenez-moi à l'ouverture : ${email}`)}`;
  document.getElementById('notify-msg').hidden = false;
});

const toTop = document.getElementById('to-top');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > innerHeight * 0.8), { passive: true });

document.querySelectorAll('.fold').forEach((d) => d.addEventListener('click', (e) => {
  if (e.target.closest('summary, a')) return;
  d.open = !d.open;
}));
