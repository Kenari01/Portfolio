// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Copie rapide de l'adresse e-mail
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('kenari.cheng@icloud.com').then(() => {
      copyEmailBtn.textContent = 'Adresse copiée ✓';
      setTimeout(() => {
        copyEmailBtn.textContent = "Copier l'adresse";
      }, 2500);
    });
  });
}

// Filtres de projets
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      if (category === 'all' || card.getAttribute('data-category') === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Modale interactive des projets avec liens directs vers chaque dépôt
const projectDetails = {
  'code-express': {
    title: 'Code Express — Plateforme multilingue (2026)',
    body: "Application web créée pour aider ma mère et les personnes non francophones à apprendre et réviser le code de la route.",
    points: [
      "Identification d'un besoin réel d'accessibilité linguistique au quotidien.",
      "Développement de l'interface en HTML, CSS et JavaScript Vanilla.",
      "Utilisation de l'intelligence artificielle comme co-développeur pour itérer rapidement sur le code et les traductions."
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript Vanilla', 'Inclusion', 'IA Co-développeur'],
    repoUrl: 'https://github.com/Kenari01/Code-Express-Multilingue'
  },
  ltdf: {
    title: 'La Table du Fond (LTDF) — Boutique de prêt-à-porter',
    body: "Site vitrine multi-pages (accueil, catalogue de 9 articles, contact) réalisé dans le cadre d'un projet de cours en HTML5 et CSS3 pur, sans JavaScript ni framework.",
    points: [
      "Architecture HTML sémantique (<header>, <nav>, <main>, <section>, <article>, <footer>) et identité visuelle bleu marine & crème.",
      "Mise en page moderne avec CSS Grid (repeat(auto-fit, minmax(220px, 1fr))), Flexbox et typographie fluide via clamp().",
      "Accessibilité renforcée : navigation au clavier (:focus), prise en charge de prefers-reduced-motion et formulaire de contact typé."
    ],
    tags: ['HTML5', 'CSS3 Pur', 'CSS Grid', 'Responsive', 'Accessibilité', 'GitHub Pages'],
    repoUrl: 'https://github.com/Kenari01/LTDF-Boutique-fictive',
    liveUrl: 'https://kenari01.github.io/LTDF-Boutique-fictive/'
  },
  'calculatrice-c': {
    title: 'Calculatrice en ligne de commande (CODA)',
    body: "Application console développée en langage C dans le cadre de ma formation chez CODA.",
    points: [
      "Exécution des opérations arithmétiques de base en ligne de commande.",
      "Structuration claire du code en fonctions et gestion des cas d'erreur de saisie (division par zéro, entrées invalides).",
      "Compilation et tests sous environnement Linux."
    ],
    tags: ['Langage C', 'CLI', 'Algorithmique', 'Linux'],
    repoUrl: 'https://github.com/Kenari01/coda-bnv-calculatrice'
  },
  'morpion-c': {
    title: 'Morpion en C (Tic-Tac-Toe)',
    body: "Implémentation complète du jeu du morpion en langage C opposant un joueur humain à un bot.",
    points: [
      "Représentation et affichage dynamique de la grille de jeu en console.",
      "Gestion de l'alternance des tours et vérification de la validité des coups.",
      "Détection des alignements gagnants (lignes, colonnes, diagonales) et logique de décision simple du bot."
    ],
    tags: ['Langage C', 'Tableaux', 'Conditions', 'Logique de jeu'],
    repoUrl: 'https://github.com/Kenari01/Tic-Tac-Toe'
  },
  'nombre-magique': {
    title: 'Jeu du nombre magique en C',
    body: "Mini-jeu algorithmique en ligne de commande conçu pour maîtriser les structures de contrôle en C.",
    points: [
      "Génération d'un nombre mystère aléatoire à chaque partie.",
      "Boucle interactive guidant l'utilisateur avec des indices « plus grand » ou « plus petit ».",
      "Comptabilisation et gestion du nombre de tentatives."
    ],
    tags: ['Langage C', 'Boucles', 'Aléatoire', 'CLI'],
    repoUrl: 'https://github.com/Kenari01/projet-N-magique'
  },
  portfolio: {
    title: 'Portfolio personnel — Kenari Cheng',
    body: "Site vitrine conçu pour présenter mon parcours scientifique et informatique dans le cadre de ma recherche d'alternance.",
    points: [
      "Architecture sémantique en HTML5 et mise en page responsive en CSS3.",
      "Filtrage dynamique des réalisations et fenêtre modale interactive en JavaScript.",
      "Accès direct au CV PDF, au profil LinkedIn et aux dépôts GitHub."
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    repoUrl: 'https://github.com/Kenari01'
  }
};

const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalPoints = document.getElementById('modalPoints');
const modalTags = document.getElementById('modalTags');
const modalRepoLink = document.getElementById('modalRepoLink');
const modalLiveLink = document.getElementById('modalLiveLink');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');

document.querySelectorAll('.open-modal').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const key = trigger.getAttribute('data-project');
    const data = projectDetails[key];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalBody.textContent = data.body;
    modalPoints.innerHTML = '';
    data.points.forEach(pt => {
      const li = document.createElement('li');
      li.textContent = pt;
      modalPoints.appendChild(li);
    });
    modalTags.innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join('');
    modalRepoLink.href = data.repoUrl || 'https://github.com/Kenari01';

    if (data.liveUrl) {
      modalLiveLink.href = data.liveUrl;
      modalLiveLink.style.display = 'inline-flex';
    } else {
      modalLiveLink.style.display = 'none';
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
});