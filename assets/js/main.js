/**
 * Fri Lingua - Script principal
 * Navigation mobile, modals, FAQ, pré-remplissage formulaires
 */

// ============================================
// DONNÉES EXEMPLES
// ============================================

const languages = [
  { slug: 'anglais', name: 'Anglais' },
  { slug: 'allemand', name: 'Allemand' },
  { slug: 'espagnol', name: 'Espagnol' },
  { slug: 'italien', name: 'Italien' },
  { slug: 'chinois', name: 'Chinois' },
  { slug: 'japonais', name: 'Japonais' }
];

const countries = [
  { lang: 'anglais', slug: 'royaume-uni', name: 'Royaume-Uni' },
  { lang: 'anglais', slug: 'irlande', name: 'Irlande' },
  { lang: 'anglais', slug: 'malte', name: 'Malte' },
  { lang: 'anglais', slug: 'canada', name: 'Canada' },
  { lang: 'anglais', slug: 'australie', name: 'Australie' },
  { lang: 'anglais', slug: 'nouvelle-zelande', name: 'Nouvelle-Zélande' },
  { lang: 'anglais', slug: 'etats-unis', name: 'États-Unis' },
  { lang: 'allemand', slug: 'allemagne', name: 'Allemagne' },
  { lang: 'allemand', slug: 'autriche', name: 'Autriche' },
  { lang: 'espagnol', slug: 'espagne', name: 'Espagne' },
  { lang: 'espagnol', slug: 'mexique', name: 'Mexique' },
  { lang: 'espagnol', slug: 'argentine', name: 'Argentine' },
  { lang: 'italien', slug: 'italie', name: 'Italie' }
];

const cities = [
  {
    lang: 'anglais',
    country: 'royaume-uni',
    slug: 'londres',
    name: 'Londres',
    highlights: ['Écoles certifiées', 'Famille d\'accueil', 'Activités culturelles']
  },
  {
    lang: 'anglais',
    country: 'royaume-uni',
    slug: 'oxford',
    name: 'Oxford',
    highlights: ['Universités prestigieuses', 'Ambiance étudiante', 'Histoire']
  },
  {
    lang: 'anglais',
    country: 'irlande',
    slug: 'dublin',
    name: 'Dublin',
    highlights: ['Accueil chaleureux', 'Écoles modernes', 'Vie nocturne']
  },
  {
    lang: 'anglais',
    country: 'malte',
    slug: 'sliema',
    name: 'Sliema',
    highlights: ['Climat méditerranéen', 'Prix attractifs', 'Plages']
  },
  {
    lang: 'allemand',
    country: 'allemagne',
    slug: 'berlin',
    name: 'Berlin',
    highlights: ['Ville dynamique', 'Culture riche', 'Écoles reconnues']
  },
  {
    lang: 'allemand',
    country: 'allemagne',
    slug: 'munich',
    name: 'Munich',
    highlights: ['Tradition bavaroise', 'Qualité de vie', 'Excellence académique']
  },
  {
    lang: 'espagnol',
    country: 'espagne',
    slug: 'barcelone',
    name: 'Barcelone',
    highlights: ['Architecture unique', 'Plage', 'Vie étudiante']
  },
  {
    lang: 'espagnol',
    country: 'espagne',
    slug: 'madrid',
    name: 'Madrid',
    highlights: ['Capitale culturelle', 'Musées', 'Gastronomie']
  },
  {
    lang: 'italien',
    country: 'italie',
    slug: 'florence',
    name: 'Florence',
    highlights: ['Art et histoire', 'Cuisine toscane', 'Écoles d\'art']
  }
];

const rabais = [
  {
    title: 'Duo',
    desc: 'Réduction si deux étudiants voyagent ensemble'
  },
  {
    title: 'Saison',
    desc: 'Offres selon période'
  },
  {
    title: 'Fidélité',
    desc: 'Avantages pour les clients récurrents'
  },
  {
    title: 'Groupe',
    desc: 'Tarifs préférentiels pour groupes de 5+'
  }
];

const bonsCadeaux = [
  {
    title: 'Offrir un séjour',
    desc: 'Procédure et conditions pour offrir un séjour linguistique en cadeau'
  }
];

const actualites = [
  {
    title: 'Nouvelle liaison Genève—Boston',
    date: '2025-09-01',
    tag: 'Transport',
    excerpt: 'Découvrez notre nouvelle offre de séjours à Boston avec vols directs depuis Genève.'
  },
  {
    title: 'Partenariat avec écoles irlandaises',
    date: '2025-08-15',
    tag: 'Partenaires',
    excerpt: 'Nous avons signé de nouveaux partenariats avec des écoles certifiées en Irlande.'
  },
  {
    title: 'Nouveaux programmes été 2025',
    date: '2025-07-20',
    tag: 'Programmes',
    excerpt: 'Explorez nos nouveaux programmes d\'été pour jeunes adultes en Espagne et en Italie.'
  }
];

// ============================================
// NAVIGATION MOBILE
// ============================================

function initMobileNav() {
  const menuToggle = document.querySelector('.header__menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavClose = document.querySelector('.mobile-nav__close');
  const body = document.body;

  if (!menuToggle || !mobileNav) return;

  function openNav() {
    mobileNav.classList.add('is-open');
    body.style.overflow = 'hidden';
    // Focus trap: focuser le premier lien
    const firstLink = mobileNav.querySelector('.mobile-nav__link');
    if (firstLink) {
      firstLink.focus();
    }
  }

  function closeNav() {
    mobileNav.classList.remove('is-open');
    body.style.overflow = '';
    menuToggle.focus();
  }

  menuToggle.addEventListener('click', openNav);
  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeNav);
  }

  // Fermer avec Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
      closeNav();
    }
  });

  // Fermer en cliquant sur le backdrop
  mobileNav.addEventListener('click', (e) => {
    if (e.target === mobileNav) {
      closeNav();
    }
  });
}

// ============================================
// MODAL RDV
// ============================================

function initRdvModal() {
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalClose = document.querySelector('.modal__close');
  const rdvButtons = document.querySelectorAll('[data-open-rdv]');
  const body = document.body;

  if (!modalOverlay) return;

  function openModal() {
    modalOverlay.classList.add('is-open');
    body.style.overflow = 'hidden';
    // Focus trap: focuser le bouton de fermeture
    if (modalClose) {
      modalClose.focus();
    }
    // Ajouter aria-modal
    modalOverlay.setAttribute('aria-modal', 'true');
    modalOverlay.setAttribute('role', 'dialog');
    modalOverlay.setAttribute('aria-labelledby', 'modal-title');
  }

  function closeModal() {
    modalOverlay.classList.remove('is-open');
    body.style.overflow = '';
    modalOverlay.removeAttribute('aria-modal');
    modalOverlay.removeAttribute('role');
    modalOverlay.removeAttribute('aria-labelledby');
  }

  // Ouvrir modal
  rdvButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Fermer modal
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Fermer avec Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Fermer en cliquant sur le backdrop
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Focus trap simple: garder le focus dans la modal
  const focusableElements = modalOverlay.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  modalOverlay.addEventListener('keydown', (e) => {
    if (!modalOverlay.classList.contains('is-open')) return;

    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
}

// ============================================
// FAQ ACCORDÉON
// ============================================

function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    if (!question) return;

    // Initialiser état fermé
    item.setAttribute('aria-expanded', 'false');
    const answerId = `faq-answer-${Math.random().toString(36).substr(2, 9)}`;
    const answer = item.querySelector('.faq__answer');
    if (answer) {
      answer.id = answerId;
      question.setAttribute('aria-controls', answerId);
    }

    question.addEventListener('click', () => {
      const isExpanded = item.getAttribute('aria-expanded') === 'true';
      item.setAttribute('aria-expanded', !isExpanded);
    });
  });
}

// ============================================
// CHATBOT
// ============================================

function initChatbot() {
  const chatbotToggle = document.querySelector('.chatbot-toggle');
  const chatbotPanel = document.querySelector('.chatbot-panel');
  const chatbotClose = document.querySelector('.chatbot-panel__close');

  if (!chatbotToggle || !chatbotPanel) return;

  function openChatbot() {
    chatbotPanel.classList.add('is-open');
  }

  function closeChatbot() {
    chatbotPanel.classList.remove('is-open');
  }

  chatbotToggle.addEventListener('click', openChatbot);
  if (chatbotClose) {
    chatbotClose.addEventListener('click', closeChatbot);
  }

  // Fermer avec Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatbotPanel.classList.contains('is-open')) {
      closeChatbot();
    }
  });
}

// ============================================
// PRÉ-REMPLISSAGE FORMULAIRE
// ============================================

function prefillContactFromContext() {
  const form = document.querySelector('.form');
  if (!form) return;

  // Lire les paramètres URL
  const urlParams = new URLSearchParams(window.location.search);
  const langue = urlParams.get('langue');
  const pays = urlParams.get('pays');
  const ville = urlParams.get('ville');

  // Pré-remplir les champs si présents
  if (langue) {
    const langueSelect = form.querySelector('[name="langue"]');
    if (langueSelect) {
      // Trouver l'option correspondante
      const options = langueSelect.querySelectorAll('option');
      options.forEach(opt => {
        if (opt.value === langue || opt.textContent.toLowerCase().includes(langue.toLowerCase())) {
          langueSelect.value = opt.value;
        }
      });
    }
  }

  if (pays) {
    const paysSelect = form.querySelector('[name="pays"]');
    if (paysSelect) {
      const options = paysSelect.querySelectorAll('option');
      options.forEach(opt => {
        if (opt.value === pays || opt.textContent.toLowerCase().includes(pays.toLowerCase())) {
          paysSelect.value = opt.value;
        }
      });
    }
  }

  if (ville) {
    const villeSelect = form.querySelector('[name="ville"]');
    if (villeSelect) {
      const options = villeSelect.querySelectorAll('option');
      options.forEach(opt => {
        if (opt.value === ville || opt.textContent.toLowerCase().includes(ville.toLowerCase())) {
          villeSelect.value = opt.value;
        }
      });
    }
  }

  // Sauvegarder dans localStorage pour persistance
  if (langue || pays || ville) {
    const context = { langue, pays, ville };
    localStorage.setItem('contactContext', JSON.stringify(context));
  } else {
    // Essayer de récupérer depuis localStorage
    const saved = localStorage.getItem('contactContext');
    if (saved) {
      try {
        const context = JSON.parse(saved);
        if (context.langue) {
          const langueSelect = form.querySelector('[name="langue"]');
          if (langueSelect) langueSelect.value = context.langue;
        }
        if (context.pays) {
          const paysSelect = form.querySelector('[name="pays"]');
          if (paysSelect) paysSelect.value = context.pays;
        }
        if (context.ville) {
          const villeSelect = form.querySelector('[name="ville"]');
          if (villeSelect) villeSelect.value = context.ville;
        }
      } catch (e) {
        console.error('Erreur parsing localStorage:', e);
      }
    }
  }
}

// ============================================
// LAZY LOADING IMAGES
// ============================================

function initLazyImages() {
  // Utiliser l'attribut natif loading="lazy" si supporté
  const images = document.querySelectorAll('img[data-src]');
  
  if ('loading' in HTMLImageElement.prototype) {
    // Support natif
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  } else {
    // Fallback: Intersection Observer
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initRdvModal();
  initFaqAccordion();
  initChatbot();
  prefillContactFromContext();
  initLazyImages();
});


