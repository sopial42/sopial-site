const FEATURES = [
  'Exporter PDF', 'Exporter PDF v2', 'Export Excel', 'Export CSV (bêta)', 'Mode sombre', 'Mode sombre bis', 'Thème Noël',
  'Tableau de bord', 'Tableau de bord 2', 'Statistiques', 'Stats avancées', 'Rapport hebdo', 'Rapport mensuel', 'Rapport annuel',
  'Chat interne', 'Visio', 'Agenda', 'Agenda partagé', 'Rappels', 'Rappels SMS', 'Notifications', 'Notif. push', 'Badges',
  'Classement', 'Gamification', 'Mode zen', 'Assistant IA', 'Assistant IA 2', 'Résumé IA', 'Traduction', 'Dictée vocale',
  'Signature', 'Tampon', 'Archivage', 'Corbeille', 'Corbeille 2', 'Favoris', 'Étiquettes', 'Couleurs', 'Icônes perso',
  'Import Drive', 'Import Dropbox', 'Import FTP', 'Webhooks', 'API', 'Zapier', 'Calendrier iCal', 'QR code', 'Scanner',
  'Multi-langue', 'Raccourcis', 'Mode expert', 'Mode simple', 'Onboarding', 'Tutoriel', 'FAQ', 'Forum', 'Parrainage',
  'Cartes cadeaux', 'Boutique', 'Facturation', 'Devis', 'Relances', 'Sondages', 'Quiz', 'Météo', 'Fil d’actu', 'Journal',
];
const USED = { 'Nouveau dossier': 52, 'Mes dossiers': 31, 'Partager': 10 };

const grid = document.getElementById('feature-grid');
const names = [...FEATURES, ...FEATURES.map((f) => `${f} v2`), ...FEATURES.map((f) => `${f} (bêta)`)];
names.splice(9, 0, 'Nouveau dossier');
names.splice(61, 0, 'Mes dossiers');
names.splice(122, 0, 'Partager');
for (const n of names) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'feat';
  b.textContent = n;
  b.tabIndex = -1;
  b.dataset.usage = USED[n] ?? 0;
  if (USED[n]) b.classList.add('used');
  grid.appendChild(b);
}

const compare = document.getElementById('compare');
const range = document.getElementById('compare-range');
const setSplit = () => compare.style.setProperty('--split', `${range.value}%`);
range.addEventListener('input', setSplit);
setSplit();

const btn = document.getElementById('heatmap-btn');
const stats = document.getElementById('usage-stats');
btn.addEventListener('click', () => {
  const on = !compare.classList.contains('heatmap');
  compare.classList.toggle('heatmap', on);
  btn.setAttribute('aria-pressed', String(on));
  btn.textContent = on ? "Masquer l'usage" : "Afficher l'usage réel";
  if (on) { range.value = 100; setSplit(); }
  const share = Object.values(USED).reduce((a, b) => a + b, 0);
  stats.textContent = on ? `${names.length} fonctionnalités · ${Object.keys(USED).length} vraiment utilisées · ${share} % des clics` : '';
});
