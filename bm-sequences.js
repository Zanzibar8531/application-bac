/* ============================================================
   BACMASTER — bm-sequences.js
   1) SÉQUENCES : plusieurs chapitres regroupés sous une seule carte (ex. « JavaScript » = 4 parties).
      Aucune donnée n'est déplacée : les chapitres gardent leur nom, leurs cartes et leur progression.
   2) NUMÉROTATION : les cartes de la liste « Cours » sont numérotées dans l'ordre conseillé.
   3) Dans un cours de séquence : barre « Partie 2/4 » + bouton « Partie suivante ».
   4) Blocs « ▶ Essaie » (<div class="bm-try" data-code="…">) : code modifiable et exécutable dans une iframe isolée
      (bmSandboxFrame, sans accès à l'appli ni au réseau).
   Chargé en dernier : il enveloppe goModeChapters, chapBack, renderChapter et renderTabContent.
   Pour ajouter une séquence : ajouter une entrée dans PLAN ci-dessous (noms de chapitres EXACTS).
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Ordre conseillé + séquences, par matière ----------
     Une chaîne = un chapitre seul ; un objet {id, name, icon, parts:[…]} = une séquence.
     Les chapitres non listés restent affichés après, dans leur ordre habituel. */
  var PLAN = {
    'Informatique': [
      "BacMaster 0 — Feuille de route : refaire l'appli tout seul",
      { id: 'html-css', name: 'HTML & CSS', icon: '🌐', parts: [
        'HTML — structure, sémantique & formulaires',
        'CSS 1 — sélecteurs, boîte, couleurs & texte',
        'CSS 2 — mise en page : Flexbox, Grid & responsive' ] },
      { id: 'javascript', name: 'JavaScript', icon: '🟨', parts: [
        'JavaScript 1 — variables, types, conditions & boucles',
        'JavaScript 2 — fonctions, tableaux, objets & JSON',
        'JavaScript 3 — le DOM & les événements (afficher des pages)',
        'JavaScript 4 — mémoriser : localStorage, JSON & asynchrone' ] },
      "Flashcards : l'algorithme de révision espacée (SRS)",
      'Appli installable : PWA, manifest & service worker',
      'Un compte et une base en ligne : Supabase, SQL & synchronisation',
      'Git & le versioning — indispensable dès que tu codes',
      { id: 'projets-web', name: 'Projets web', icon: '🛠️', parts: [
        'Créer une interface web (HTML/CSS/JS) — objectif décembre',
        'Mini-projets HTML/CSS/JS — construire une interface' ] },
      { id: 'algo', name: 'Algorithmique', icon: '🧮', parts: [
        'Programmation & algorithmique',
        'Algorithmique 2 — récursivité, tris & complexité' ] },
      'Linux & terminal — les commandes qui servent vraiment',
      { id: 'reseaux', name: 'Réseaux', icon: '🌍', parts: [
        'Réseaux, systèmes & données',
        'Réseaux 2 — IP, DNS & HTTP : ce qui se passe quand tu ouvres un site' ] },
      'Bases de données & SQL — écrire ses premières requêtes',
      { id: 'python', name: 'Python', icon: '🐍', parts: [
        'Python en pratique — premiers pas',
        'Python 1 — fonctions, portée & bonnes pratiques',
        'Python 2 — listes, tuples, dictionnaires & ensembles',
        'Python 3 — fichiers, erreurs & modules',
        'Python 4 — programmation orientée objet (classes)',
        'Python 5 — projet : simulateur de placement',
        "Mini-projets Python — s'entraîner en codant" ] },
      { id: 'java', name: 'Java', icon: '☕', parts: [
        'Java 1 — premiers pas : JDK, types, conditions & boucles',
        'Java 2 — méthodes, tableaux, classes & objets' ] },
      'Ressources pour progresser (gratuit)'
    ],
    'Cybersécurité': [
      { id: 'cyber-bases', name: 'Bases de la cybersécurité', icon: '🛡️', parts: [
        'Les menaces & attaques courantes',
        'Se protéger : bonnes pratiques',
        'Mots de passe, 2FA & passkeys : protéger ses comptes',
        'Arnaques bancaires : phishing, faux conseillers & SIM swap' ] },
      { id: 'securiser-appli', name: 'Sécuriser son appli', icon: '🔐', parts: [
        "Sécuriser son appli 1 — XSS : bloquer l'injection de code",
        'Sécuriser son appli 2 — comptes, rôles & règles RLS',
        'Sécuriser son appli 3 — secrets, clés & dépendances',
        'Sécuriser son appli 4 — auditer sa propre appli (OWASP)' ] },
      'Sécurité web : failles courantes (OWASP) & parades',
      'Cryptographie de base : comment ça protège tes données',
      'OSINT & vie privée en ligne',
      'Sécurité défensive : durcir un système',
      'Défense — lire des logs, repérer une intrusion & réagir (blue team)',
      'Les bases du pentest (légal)',
      'Accès à distance à tes appareils (légal)',
      'Ressources pour progresser (gratuit et légal)'
    ],
    'Bourse & Investissement': [
      { id: 'comprendre-bourse', name: 'Comprendre la bourse', icon: '📈', parts: [
        "C'est quoi la bourse, vraiment ?",
        'Les bases de la bourse',
        'ETF, actions & stratégies d\'investissement' ] },
      'Éviter les pièges : arnaques, biais & erreurs de débutant',
      'Construire un portefeuille : risque, diversification & DCA',
      { id: 'fiscalite', name: 'Fiscalité', icon: '🧾', parts: [
        "Fiscalité de l'investissement : PEA, CTO & flat tax",
        'Fiscalité en 2026 : PEA, CTO, assurance-vie' ] },
      { id: 'se-lancer', name: 'Se lancer concrètement', icon: '🚀', parts: [
        'Se lancer concrètement : ouvrir un PEA et choisir ses ETF',
        'Fortuneo : ouvrir et utiliser ton compte bourse' ] },
      { id: 'macro', name: 'Économie : inflation, taux, matières premières', icon: '🌐', parts: [
        'Inflation et taux d\'intérêt : comprendre les bases macro',
        'Matières premières : lire l\'économie mondiale' ] }
    ],
    "Français": [
      { id: "fr-methode", name: "Méthode & outils d'analyse", icon: "📝", parts: [
        "Figures de style",
        "Mouvements littéraires",
        "Registres & méthode bac",
        "L'analyse linéaire : la méthode pas à pas" ] },
      { id: "fr-rimbaud", name: "Rimbaud — les poèmes du parcours", icon: "🌿", parts: [
        "T1 — Le dormeur du val",
        "T2 — Roman (Rimbaud)",
        "T3 — Ma Bohême (Rimbaud)" ] },
      { id: "fr-graffigny", name: "Graffigny — Lettres d’une Péruvienne", icon: "💌", parts: [
        "Tout savoir sur Graffigny",
        "Les Lettres d’une Péruvienne — Zilia",
        "T4 — Lettre XII (Graffigny)",
        "T5 — Lettre XXXVIII (Graffigny)" ] },
      "Conférence n°1 — Ruines, mémoire et invisibilité (Syrie)",
      "Montaigne — « Des coches » (Essais, III, 6)"
    ],
    "Maths": [
      "Automatismes — calcul rapide",
      { id: "maths-fonctions", name: "Fonctions", icon: "📈", parts: [
        "Fonctions — généralités",
        "Fonctions affines & droites",
        "Second degré",
        "Dérivation",
        "Fonctions exp & ln" ] },
      { id: "maths-geometrie", name: "Trigonométrie & produit scalaire", icon: "📐", parts: [
        "Trigonométrie",
        "Produit scalaire & loi d'Al-Kashi" ] },
      "Suites numériques",
      "Probabilités"
    ],
    "Histoire-Géo": [
      { id: "hg-reperes", name: "Repères", icon: "🗓️", parts: [
        "Grandes dates à connaître",
        "Notions clés" ] },
      { id: "hg-france", name: "France : de la Révolution à 1870", icon: "🇫🇷", parts: [
        "La Révolution française en détail (1789-1799)",
        "Chapitre 2 — Transformations politiques et sociales en France (1848-1870)" ] },
      "La mondialisation : acteurs, flux et espaces"
    ],
    "Anglais": [
      { id: "ang-grammaire", name: "Grammaire", icon: "🔤", parts: [
        "Grammar Essentials",
        "Advanced Grammar Structures" ] },
      { id: "ang-expression", name: "Expression écrite & orale (Bac)", icon: "🗣️", parts: [
        "Méthode : Expression écrite & orale (Bac)",
        "Linkers & Connectors (Bac)",
        "How to Describe a Picture — Décrire une image" ] },
      "Vocabulary & Expressions",
      "Genetic Modification — Arguments for and against"
    ],
    "Espagnol": [
      { id: "esp-langue", name: "La langue : vocabulaire, grammaire, méthode", icon: "🇪🇸", parts: [
        "Vocabulario esencial",
        "Gramática",
        "Méthode : expression écrite & orale" ] },
      "Eje 2 — El espacio andino y el cóndor",
      "Mi proyecto — Fuerzas Armadas y diplomacia de España : conditions & parcours"
    ],
    "Ingénierie & Dév. Durable": [
      "Les 3 champs : Énergie, Information, Matière",
      "Développement durable & cycle de vie produit",
      "Structures & résistance des matériaux",
      "Systèmes automatisés : capteurs, actionneurs & GRAFCET",
      { id: "i2d-energie", name: "Énergie & puissance", icon: "⚡", parts: [
        "Puissance & Énergie : unités, coûts et batteries",
        "Fiche révision TP : énergie d'un bâtiment, mesures & moteur" ] }
    ],
    "Innovation Techno.": [
      { id: "innov-demarche", name: "Démarche d'innovation", icon: "💡", parts: [
        "Démarche de créativité & innovation",
        "Cours 1 — Approche design : conception, démarche & brevet",
        "Propriété intellectuelle & veille technologique" ] }
    ],
    "Entrepreneuriat & Contenu": [
      { id: "entre-projet", name: "Du contenu au premier projet", icon: "🚀", parts: [
        "Créer & faire grandir du contenu",
        "Monétisation & bases entrepreneuriales",
        "Se lancer concrètement : ton premier petit projet" ] }
    ],
    "Science de l'Apprentissage": [
      { id: "appr-methode", name: "Apprendre à apprendre", icon: "🧠", parts: [
        "Mémoriser efficacement",
        "Prise de notes efficace",
        "Concentration, temps & organisation",
        "Gérer le stress avant un examen" ] }
    ],
    "Bases Juridiques & Admin": [
      { id: "jur-vie", name: "Vie pratique", icon: "🏠", parts: [
        "Comprendre sa fiche de paie & son contrat",
        "Vie pratique : logement, banque, démarches" ] },
      { id: "jur-numerique", name: "Droit du numérique & données", icon: "⚖️", parts: [
        "Droit du numérique & cybersécurité",
        "RGPD & ton appli — données personnelles, mineurs & obligations" ] }
    ]
  };

  var curSeqId = '';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function chapters(subj) { return (typeof db !== 'undefined' && db[subj]) ? db[subj] : {}; }

  /* ---------- Pages : « Cours — page 2 » est une page du chapitre « Cours » ----------
     Chaque page est un vrai chapitre (donc enregistré et synchronisé à part) : deux personnes sur
     deux pages différentes ne se gênent jamais. Le chapitre sans suffixe est la page 1. */
  var PAGE_RE = / — page (\d+)$/;
  function baseOf(n) { return String(n).replace(PAGE_RE, ''); }
  function pagesOf(chs, base) {
    var l = [];
    Object.keys(chs).forEach(function (n) { var m = PAGE_RE.exec(n); if (m && n.slice(0, m.index) === base) l.push({ n: n, k: +m[1] }); });
    l.sort(function (a, b) { return a.k - b.k; });
    return l.map(function (o) { return o.n; });
  }
  function pageSeq(base) { return { id: 'pages:' + base, name: base, icon: '📄', pages: true }; }
  function unit(seq) { return seq && seq.pages ? 'Page' : 'Partie'; }

  /* ---------- Espace « Révisions Bac » : les fiches de synthèse pour les épreuves ----------
     Une fiche est un vrai chapitre dont le nom commence par un préfixe (ex. « Fiche Bac Maths — Dérivation ») :
     elle s'écrit, se synchronise et se révise comme n'importe quel cours, mais n'apparaît que dans cet espace. */
  var REV = {
    'Maths': [{ id: 'maths', label: 'Bac de maths', icon: '📐', prefix: 'Fiche Bac Maths — ' }],
    'Français': [
      { id: 'ecrit', label: 'Bac de français — écrit', icon: '✍️', prefix: 'Fiche Bac Écrit — ' },
      { id: 'oral', label: 'Bac de français — oral', icon: '🎤', prefix: 'Fiche Oral — ' }]
  };
  function revSection(subj, n) { var l = REV[subj] || []; for (var i = 0; i < l.length; i++) if (String(n).indexOf(l[i].prefix) === 0) return l[i]; return null; }
  function revNames(subj) { return Object.keys(chapters(subj)).filter(function (n) { return revSection(subj, n); }); }

  /* Liste ordonnée des entrées d'une matière : [{ch}] ou [{seq, parts:[chapitres existants]}] */
  function plan(subj) {
    var chs = chapters(subj), names = Object.keys(chs), used = {}, out = [];
    function group(base) { var l = chs[base] ? [base] : []; return l.concat(pagesOf(chs, base)); }
    function mark(n) { used[n] = 1; }
    (PLAN[subj] || []).forEach(function (it) {
      if (typeof it === 'string') {
        var g = group(it); g.forEach(mark);
        if (g.length > 1) out.push({ seq: pageSeq(it), parts: g }); else if (g.length === 1) out.push({ ch: g[0] });
        return;
      }
      var parts = [];
      it.parts.forEach(function (p) { group(p).forEach(function (x) { if (parts.indexOf(x) < 0) parts.push(x); }); });
      parts.forEach(mark);
      if (parts.length > 1) out.push({ seq: it, parts: parts });
      else if (parts.length === 1) out.push({ ch: parts[0] });
    });
    names.forEach(function (n) {
      if (used[n] || revSection(subj, n)) return;
      var g = group(baseOf(n)); if (!g.length) g = [n];
      g.forEach(mark);
      if (g.length > 1) out.push({ seq: pageSeq(baseOf(n)), parts: g }); else out.push({ ch: g[0] });
    });
    return out;
  }
  function seqOf(subj, ch) {
    if (revSection(subj, ch)) {
      var b = baseOf(ch), chs = chapters(subj), g = (chs[b] ? [b] : []).concat(pagesOf(chs, b));
      return g.length > 1 && g.indexOf(ch) >= 0 ? { seq: pageSeq(b), parts: g, index: g.indexOf(ch) } : null;
    }
    var p = plan(subj);
    for (var i = 0; i < p.length; i++) {
      if (p[i].seq) { var k = p[i].parts.indexOf(ch); if (k >= 0) return { seq: p[i].seq, parts: p[i].parts, index: k }; }
    }
    return null;
  }
  function isRead(subj, ch) { return !!(chapters(subj)[ch] && chapters(subj)[ch].lastRead); }
  function dueIn(subj, ch) {
    try { var d = chapters(subj)[ch]; return (d.flashcards || []).filter(function (c) { return isDueIn(d, c); }).length; } catch (e) { return 0; }
  }
  function cardsIn(subj, ch) { return (chapters(subj)[ch].flashcards || []).length; }

  /* ---------- Liste « Cours » : numérotation + cartes de séquence ---------- */
  function patchList() {
    var grid = document.querySelector('.chapters-grid');
    if (!grid || grid.getAttribute('data-bmseq')) return;
    grid.setAttribute('data-bmseq', '1');
    var cards = Array.prototype.slice.call(grid.children), addCard = null, byName = {};
    cards.forEach(function (c) {
      var n = c.querySelector('.chcard-name');
      if (!n) return;
      if (/addChapter\(/.test(c.getAttribute('onclick') || '')) { addCard = c; return; }
      byName[n.textContent.trim()] = c;
    });
    var entries = plan(curSubject), num = 0;
    grid.innerHTML = '';
    if (REV[curSubject]) {
      var rn = revNames(curSubject).filter(function (n) { return !(PAGE_RE.test(n) && chapters(curSubject)[baseOf(n)]); }).length;
      var rd = revNames(curSubject).reduce(function (s, n) { return s + dueIn(curSubject, n); }, 0);
      var rc = document.createElement('div'); rc.className = 'chcard bm-revcard'; rc.setAttribute('role', 'button'); rc.setAttribute('tabindex', '0'); rc.setAttribute('data-rev', '1');
      rc.innerHTML = '<div class="chcard-name">🎓 Révisions Bac</div><div class="chcard-meta"><span>📌 ' + rn + ' fiche' + (rn > 1 ? 's' : '') + '</span>' +
        (rd > 0 ? '<span style="color:#4f46e5">⏰ ' + rd + ' à réviser</span>' : '') + '</div><div class="bm-rev-sub">' + REV[curSubject].map(function (s) { return s.icon + ' ' + esc(s.label); }).join('<br>') + '</div>';
      grid.appendChild(rc);
    }
    entries.forEach(function (e) {
      num++;
      if (e.ch) {
        var c = byName[e.ch]; if (!c) return;
        c.querySelector('.chcard-name').textContent = num + '. ' + e.ch;
        grid.appendChild(c);
      } else {
        var read = e.parts.filter(function (p) { return isRead(curSubject, p); }).length;
        var due = e.parts.reduce(function (s, p) { return s + dueIn(curSubject, p); }, 0);
        var nCards = e.parts.reduce(function (s, p) { return s + cardsIn(curSubject, p); }, 0);
        var badge = read === 0 ? '<span class="chcard-badge badge-new">🆕 Nouveau</span>'
          : read === e.parts.length ? '<span class="chcard-badge badge-read">✅ ' + (e.seq.pages ? 'Cours lu en entier' : 'Séquence lue en entier') + '</span>'
          : '<span class="chcard-badge badge-recent">📍 ' + unit(e.seq) + ' ' + (read + 1) + '/' + e.parts.length + ' à lire</span>';
        var d = document.createElement('div');
        d.className = 'chcard bm-seqcard';
        d.setAttribute('role', 'button'); d.setAttribute('tabindex', '0'); d.setAttribute('data-seq', e.seq.id);
        d.innerHTML = '<div class="chcard-name">' + num + '. ' + e.seq.icon + ' ' + esc(e.seq.name) + '</div>' +
          '<div class="chcard-meta"><span>📚 ' + e.parts.length + (e.seq.pages ? ' pages' : ' parties') + '</span><span>📋 ' + nCards + ' cartes</span>' +
          (due > 0 ? '<span style="color:#4f46e5">⏰ ' + due + ' à réviser</span>' : '') + '</div>' +
          '<div class="bm-seq-prog" aria-hidden="true"><i style="width:' + Math.round(read / e.parts.length * 100) + '%"></i></div>' +
          '<div class="bm-seq-parts">' + e.parts.map(function (p, i) { return '<div class="' + (isRead(curSubject, p) ? 'r' : '') + '">' + (isRead(curSubject, p) ? '✓ ' : (i + 1) + '. ') + esc(p) + '</div>'; }).join('') + '</div>' + badge;
        grid.appendChild(d);
      }
    });
    if (addCard) grid.appendChild(addCard);
    grid.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('.bm-revcard')) return window.goRev();
      var c = ev.target.closest && ev.target.closest('.bm-seqcard'); if (c) window.goSequence(c.getAttribute('data-seq'));
    });
    grid.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      if (ev.target.closest && ev.target.closest('.bm-revcard')) { ev.preventDefault(); return window.goRev(); }
      var c = ev.target.closest && ev.target.closest('.bm-seqcard'); if (c) { ev.preventDefault(); window.goSequence(c.getAttribute('data-seq')); }
    });
  }

  var _goModeChapters = window.goModeChapters;
  window.goModeChapters = function (mode) {
    var r = _goModeChapters.apply(this, arguments);
    curSeqId = '';
    if (mode === 'cours') { try { patchList(); } catch (e) { console.warn('[BacMaster] séquences', e); } }
    return r;
  };

  /* ---------- Page d'une séquence ---------- */
  window.goSequence = function (id) {
    var e = plan(curSubject).filter(function (x) { return x.seq && x.seq.id === id; })[0];
    if (!e) return (id.indexOf('pages:') === 0 && revSection(curSubject, id.slice(6))) ? window.goRev() : window.goModeChapters('cours');
    curSeqId = id; curChapter = '';
    var cfg = CFG.find(function (c) { return c.name === curSubject; });
    var firstUnread = -1;
    e.parts.forEach(function (p, i) { if (firstUnread < 0 && !isRead(curSubject, p)) firstUnread = i; });
    var cards = e.parts.map(function (p, i) {
      var due = dueIn(curSubject, p), n = cardsIn(curSubject, p);
      var badge = isRead(curSubject, p) ? '<span class="chcard-badge badge-read">✅ Lue ' + (typeof fmtShortDate === 'function' ? fmtShortDate(chapters(curSubject)[p].lastRead) : '') + '</span>'
        : (i === firstUnread ? '<span class="chcard-badge badge-recent">📍 À lire maintenant</span>' : '<span class="chcard-badge badge-new">🆕 Nouveau</span>');
      return '<div class="chcard" role="button" tabindex="0" data-ch="' + esc(p) + '">' +
        '<button type="button" class="bm-rev-del" data-delpart="' + esc(p) + '" title="Supprimer ' + (e.seq.pages ? 'cette page' : 'ce chapitre') + '" aria-label="Supprimer">🗑️</button>' +
        '<div class="chcard-name">' + unit(e.seq) + ' ' + (i + 1) + '/' + e.parts.length + ' — ' + esc(p) + '</div>' +
        '<div class="chcard-meta"><span>📋 ' + n + ' carte' + (n > 1 ? 's' : '') + '</span>' +
        (due > 0 ? '<span style="color:#4f46e5">⏰ ' + due + ' à réviser</span>' : '') + '</div>' + badge + '</div>';
    }).join('');
    render('<div class="breadcrumb"><button class="bc-btn" id="bm-seq-back">← ' + (cfg ? cfg.icon + ' ' : '') + esc(curSubject) + '</button></div>' +
      '<div class="page-head"><h1 style="font-size:1.2rem">' + e.seq.icon + ' ' + esc(e.seq.name) + '</h1>' +
      '<p>' + e.parts.length + (e.seq.pages ? ' pages, à lire dans l’ordre. À la fin de chaque page, un bouton te mène à la suivante.' : ' parties, à faire dans l’ordre. À la fin de chaque partie, un bouton te mène à la suivante.') + '</p></div>' +
      '<div class="chapters-grid" style="--c:' + subjectColor(curSubject) + '">' + cards + '</div>');
    document.getElementById('bm-seq-back').onclick = function () { window.goModeChapters('cours'); };
    var grid = document.querySelector('.chapters-grid');
    function open(ev) {
      var dp = ev.target.closest && ev.target.closest('[data-delpart]');
      if (dp) { ev.preventDefault(); ev.stopPropagation(); return delPart(dp.getAttribute('data-delpart'), id); }
      var c = ev.target.closest && ev.target.closest('.chcard[data-ch]'); if (!c) return;
      if (ev.type === 'keydown') { if (ev.key !== 'Enter' && ev.key !== ' ') return; ev.preventDefault(); }
      window.bmSeqOpen(c.getAttribute('data-ch'));
    }
    grid.addEventListener('click', open); grid.addEventListener('keydown', open);
  };



  /* ---------- Supprimer une page / un chapitre d'une séquence ---------- */
  function delPart(name, seqId) {
    if (typeof bmCanEdit === 'function' && !bmCanEdit()) return typeof bmDenyEdit === 'function' ? bmDenyEdit() : false;
    var n = ((chapters(curSubject)[name] || {}).flashcards || []).length;
    customConfirm({
      icon: '🗑️', title: 'Supprimer ' + (/ — page \d+$/.test(name) ? 'cette page' : 'ce chapitre') + ' ?',
      message: '« ' + name + ' » et ses ' + n + ' carte' + (n > 1 ? 's' : '') + ' seront supprimés définitivement. Cette action est irréversible.',
      confirmLabel: 'Supprimer', cancelLabel: 'Annuler', danger: true,
      onConfirm: function () { delete db[curSubject][name]; save(); window.goSequence(seqId); }
    });
  }

  /* ---------- Page « Révisions Bac » ---------- */
  window.goRev = function () {
    var secs = REV[curSubject]; if (!secs) return window.goModeChapters('cours');
    curChapter = ''; curSeqId = '';
    var cfg = CFG.find(function (c) { return c.name === curSubject; }), chs = chapters(curSubject);
    var html = '<div class="breadcrumb"><button class="bc-btn" id="bm-rev-back">← ' + (cfg ? cfg.icon + ' ' : '') + esc(curSubject) + '</button></div>' +
      '<div class="page-head"><h1 style="font-size:1.2rem">🎓 Révisions Bac</h1><p>Ici, seulement tes fiches de synthèse : l’essentiel à savoir pour chaque épreuve, pas tout le cours. Une fiche peut avoir du cours, des flashcards et des exercices.</p></div>';
    secs.forEach(function (sec) {
      var names = revNames(curSubject).filter(function (n) { return n.indexOf(sec.prefix) === 0 && !(PAGE_RE.test(n) && chs[baseOf(n)]); });
      html += '<h2 class="bm-rev-h">' + sec.icon + ' ' + esc(sec.label) + ' <small>' + names.length + ' fiche' + (names.length > 1 ? 's' : '') + '</small></h2><div class="chapters-grid" style="--c:' + subjectColor(curSubject) + '">';
      names.forEach(function (n) {
        var due = dueIn(curSubject, n), nc = cardsIn(curSubject, n), np = pagesOf(chs, n).length;
        html += '<div class="chcard" role="button" tabindex="0" data-open="' + esc(n) + '"><div class="chcard-name">' + esc(n.slice(sec.prefix.length)) + '</div>' +
          '<div class="chcard-meta"><span>📋 ' + nc + ' carte' + (nc > 1 ? 's' : '') + '</span>' + (np ? '<span>📄 ' + (np + 1) + ' pages</span>' : '') + (due > 0 ? '<span style="color:#4f46e5">⏰ ' + due + ' à réviser</span>' : '') + '</div>' +
          (isRead(curSubject, n) ? '<span class="chcard-badge badge-read">✅ Relue</span>' : '<span class="chcard-badge badge-new">🆕 Nouvelle</span>') +
          '<button type="button" class="bm-rev-del" data-del="' + esc(n) + '" title="Supprimer la fiche" aria-label="Supprimer la fiche">🗑️</button></div>';
      });
      html += '<div class="chcard bm-rev-add" role="button" tabindex="0" data-new="' + esc(sec.id) + '"><div class="chcard-name">+ Nouvelle fiche</div></div></div>';
    });
    render(html);
    document.getElementById('bm-rev-back').onclick = function () { window.goModeChapters('cours'); };
    function act(ev) {
      if (ev.type === 'keydown') { if (ev.key !== 'Enter' && ev.key !== ' ') return; }
      var d = ev.target.closest && ev.target.closest('[data-del]');
      if (d) { ev.preventDefault(); ev.stopPropagation(); return delFiche(d.getAttribute('data-del')); }
      var nw = ev.target.closest && ev.target.closest('[data-new]');
      if (nw) { ev.preventDefault(); return newFiche(nw.getAttribute('data-new')); }
      var o = ev.target.closest && ev.target.closest('[data-open]');
      if (o) { ev.preventDefault(); curChapter = o.getAttribute('data-open'); curTab = 'cours'; chapFrom = 'rev'; renderChapter(); window.scrollTo(0, 0); }
    }
    document.querySelectorAll('.bm-rev-h ~ .chapters-grid, .page-head ~ .chapters-grid').forEach(function (g) { g.addEventListener('click', act); g.addEventListener('keydown', act); });
    window.scrollTo(0, 0);
  };
  function newFiche(secId) {
    if (typeof bmCanEdit === 'function' && !bmCanEdit()) return typeof bmDenyEdit === 'function' ? bmDenyEdit() : false;
    var sec = (REV[curSubject] || []).filter(function (s) { return s.id === secId; })[0]; if (!sec) return;
    customPrompt({
      icon: '📌', title: 'Nouvelle fiche — ' + sec.label, value: '', placeholder: 'Titre de la fiche (ex. Dérivation)', confirmLabel: 'Créer et écrire',
      onConfirm: function (name) {
        var n = (name || '').trim(); if (!n) return;
        var full = sec.prefix + n;
        if (db[curSubject][full]) { showToast('Cette fiche existe déjà !', 'warn'); return; }
        db[curSubject][full] = { cours: '', flashcards: [] }; save();
        curChapter = full; curTab = 'edit'; chapFrom = 'rev'; renderChapter();
      }
    });
  }
  function delFiche(n) {
    if (typeof bmCanEdit === 'function' && !bmCanEdit()) return typeof bmDenyEdit === 'function' ? bmDenyEdit() : false;
    customConfirm({
      icon: '🗑️', title: 'Supprimer cette fiche ?', message: '« ' + n.replace(/^Fiche [^—]*— /, '') + ' » et ses cartes (et ses pages) seront supprimées définitivement.',
      confirmLabel: 'Supprimer', cancelLabel: 'Annuler', danger: true,
      onConfirm: function () { pagesOf(db[curSubject], n).concat([n]).forEach(function (x) { delete db[curSubject][x]; }); save(); window.goRev(); }
    });
  }

  window.bmSeqOpen = function (ch) {
    var s = seqOf(curSubject, ch); if (s) curSeqId = s.seq.id;
    curChapter = ch; curTab = 'cours'; chapFrom = revSection(curSubject, ch) ? 'rev' : 'seq';
    renderChapter();
    window.scrollTo(0, 0);
  };

  var _chapBack = window.chapBack;
  window.chapBack = function () {
    if (chapFrom === 'rev') return window.goRev();
    if (chapFrom === 'seq' && curSeqId) return window.goSequence(curSeqId);
    return _chapBack.apply(this, arguments);
  };

  var _renderChapter = window.renderChapter;
  window.renderChapter = function () {
    var r = _renderChapter.apply(this, arguments);
    try {
      var s = chapFrom === 'seq' ? seqOf(curSubject, curChapter) : null;
      var b = document.querySelector('.breadcrumb .bc-btn');
      if (chapFrom === 'rev' && b) b.textContent = '← 🎓 Révisions Bac';
      else if (s && b) b.textContent = '← ' + s.seq.icon + ' ' + s.seq.name;
    } catch (e) { /* ignoré */ }
    return r;
  };

  /* ---------- Dans le cours : barre de partie + bouton « Partie suivante » ---------- */
  var _renderTabContent = window.renderTabContent;
  window.renderTabContent = function () {
    var r = _renderTabContent.apply(this, arguments);
    try {
      if (curTab === 'edit') { pagesBar(); return r; }
      if (curTab !== 'cours') return r;
      var box = document.getElementById('ws-box'); if (!box) return r;
      var s = seqOf(curSubject, curChapter);
      if (s) {
        var card = box.querySelector('.course-content-card'), body = box.querySelector('#printable-cours');
        if (card && body && !card.querySelector('.bm-seq-bar')) {
          var dots = s.parts.map(function (p, i) { return i === s.index ? '●' : (isRead(curSubject, p) ? '✓' : '○'); }).join(' ');
          var bar = document.createElement('div'); bar.className = 'bm-seq-bar';
          bar.innerHTML = '<span>' + s.seq.icon + ' <strong>' + esc(s.seq.name) + '</strong> · ' + unit(s.seq) + ' ' + (s.index + 1) + '/' + s.parts.length + '</span><span class="bm-seq-dots" aria-hidden="true">' + dots + '</span>';
          card.insertBefore(bar, body);
        }
        var nav = box.querySelector('.course-next');
        if (nav && !nav.querySelector('.bm-seq-next')) {
          var nx = document.createElement('button'); nx.type = 'button'; nx.className = 'bc-btn bm-seq-next';
          if (s.index < s.parts.length - 1) {
            nx.textContent = '➡️ ' + unit(s.seq) + ' suivante (' + (s.index + 2) + '/' + s.parts.length + ')';
            nx.onclick = function () { curSeqId = s.seq.id; window.bmSeqOpen(s.parts[s.index + 1]); };
          } else {
            nx.textContent = s.seq.pages ? '🏁 Dernière page — retour à la liste' : '🏁 Séquence terminée — retour à la liste';
            nx.onclick = function () { window.goSequence(s.seq.id); };
          }
          nav.insertBefore(nx, nav.firstChild);
          if (s.index > 0) {
            var pv = document.createElement('button'); pv.type = 'button'; pv.className = 'bc-btn';
            pv.textContent = '⬅️ ' + unit(s.seq) + ' précédente';
            pv.onclick = function () { curSeqId = s.seq.id; window.bmSeqOpen(s.parts[s.index - 1]); };
            nav.appendChild(pv);
          }
        }
      }
      enhanceTry(box);
    } catch (e) { console.warn('[BacMaster] séquences/essais', e); }
    return r;
  };


  /* ---------- Éditeur : barre des pages + « Nouvelle page » ---------- */
  function newPage() {
    if (typeof bmCanEdit === 'function' && !bmCanEdit()) return typeof bmDenyEdit === 'function' ? bmDenyEdit() : false;
    var base = baseOf(curChapter), chs = chapters(curSubject), max = 1;
    pagesOf(chs, base).forEach(function (n) { max = Math.max(max, +PAGE_RE.exec(n)[1]); });
    var name = base + ' — page ' + (max + 1);
    if (chs[name]) { showToast('Cette page existe déjà.', 'warn'); return; }
    db[curSubject][name] = { cours: '', flashcards: [] };
    save();
    curChapter = name; curTab = 'edit';
    renderChapter(); window.scrollTo(0, 0);
    showToast('📄 Page ' + (max + 1) + ' créée : écris la suite ici.', 'info');
  }
  function pagesBar() {
    var box = document.getElementById('ws-box'); if (!box || box.querySelector('.bm-pages-bar')) return;
    var base = baseOf(curChapter), chs = chapters(curSubject);
    var list = (chs[base] ? [base] : []).concat(pagesOf(chs, base));
    if (list.indexOf(curChapter) < 0) list.push(curChapter);
    var bar = document.createElement('div'); bar.className = 'bm-pages-bar';
    var h = '<span class="bm-pages-t">📄 Pages</span><span class="bm-pages-tabs">';
    list.forEach(function (n, i) { h += '<button type="button" class="bm-page-tab' + (n === curChapter ? ' on' : '') + '" data-ch="' + esc(n) + '" title="' + esc(n) + '">' + (i + 1) + '</button>'; });
    h += '</span><button type="button" class="bm-page-new">+ Nouvelle page</button>' + (list.length > 1 ? '<button type="button" class="bm-page-del" title="Supprimer cette page" aria-label="Supprimer cette page">🗑️</button>' : '');
    bar.innerHTML = h;
    bar.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button'); if (!b) return;
      if (b.classList.contains('bm-page-new')) return newPage();
      if (b.classList.contains('bm-page-del')) {
        if (typeof bmCanEdit === 'function' && !bmCanEdit()) return typeof bmDenyEdit === 'function' ? bmDenyEdit() : false;
        var cur = curChapter, k = list.indexOf(cur), nb = (chapters(curSubject)[cur] || {}).flashcards;
        return customConfirm({
          icon: '🗑️', title: 'Supprimer cette page ?', message: '« ' + cur + ' » et ses ' + (nb ? nb.length : 0) + ' cartes seront supprimées définitivement.',
          confirmLabel: 'Supprimer', cancelLabel: 'Annuler', danger: true,
          onConfirm: function () {
            delete db[curSubject][cur]; save();
            var rest = list.filter(function (x) { return x !== cur && chapters(curSubject)[x]; });
            curChapter = rest[Math.max(0, k - 1)] || rest[0]; curTab = 'edit'; renderChapter();
          }
        });
      }
      var ch = b.getAttribute('data-ch');
      if (ch && ch !== curChapter && chapters(curSubject)[ch]) { curChapter = ch; curTab = 'edit'; renderChapter(); window.scrollTo(0, 0); }
    });
    box.insertBefore(bar, box.firstChild);
  }

  /* ---------- Blocs « ▶ Essaie » : code modifiable exécuté dans une iframe isolée ---------- */
  var PRELUDE = "var __o=document.createElement('pre');__o.style.cssText='margin:0;white-space:pre-wrap;font:14px/1.5 ui-monospace,Consolas,monospace';document.body.appendChild(__o);" +
    "function __s(x){try{if(typeof x==='string')return x;if(typeof x==='function')return String(x);if(x&&typeof x==='object')return JSON.stringify(x);return String(x)}catch(e){return String(x)}}" +
    "function __w(a){__o.textContent+=a.map(__s).join(' ')+'\\n'}" +
    "console.log=function(){__w([].slice.call(arguments))};console.error=function(){__w(['Erreur :'].concat([].slice.call(arguments)))};" +
    "window.onerror=function(m){__w(['⚠️ Erreur :',m]);return true};";
  var AFTER = "setTimeout(function(){if(!__o.textContent)__o.textContent='(rien à afficher : utilise console.log pour voir une valeur)';parent.postMessage({bmTry:document.documentElement.scrollHeight},'*')},60);";
  function safeScript(t) { return String(t).replace(/<\/(script)/gi, '<\\/$1'); }

  window.addEventListener('message', function (ev) {
    if (!ev.data || typeof ev.data.bmTry !== 'number') return;
    var frames = document.querySelectorAll('.bm-try-out iframe');
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === ev.source) frames[i].style.height = Math.min(Math.max(ev.data.bmTry + 6, 44), 320) + 'px';
    }
  });

  function enhanceTry(root) {
    if (typeof window.bmSandboxFrame !== 'function') return;
    root.querySelectorAll('.bm-try:not([data-ready])').forEach(function (el) {
      var code = el.getAttribute('data-code');
      if (code == null) code = el.textContent;
      code = String(code).replace(/\r/g, '').replace(/\s+$/, '');
      el.setAttribute('data-ready', '1');
      el.innerHTML = '<div class="bm-try-h">▶ Essaie : modifie le code, puis exécute</div>' +
        '<textarea class="bm-try-code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Code à essayer"></textarea>' +
        '<div class="bm-try-bar"><button type="button" class="bm-try-run">▶ Exécuter</button><button type="button" class="bm-try-reset">↺ Remettre le code</button></div>' +
        '<div class="bm-try-out" hidden></div>';
      var ta = el.querySelector('textarea'), out = el.querySelector('.bm-try-out');
      ta.value = code;
      ta.rows = Math.min(14, Math.max(3, code.split('\n').length + 1));
      el.querySelector('.bm-try-run').addEventListener('click', function () {
        out.hidden = false; out.innerHTML = '';
        var cs = getComputedStyle(ta);
        var f = window.bmSandboxFrame({
          title: 'Résultat du code',
          css: 'body{background:' + cs.backgroundColor + ';color:' + cs.color + '}',
          html: '<body><script>' + PRELUDE + '<\/script><script>' + safeScript(ta.value) + '<\/script><script>' + AFTER + '<\/script>'
        });
        f.style.cssText = 'width:100%;height:60px;border:1px solid rgba(120,120,140,.35);border-radius:10px;background:' + cs.backgroundColor;
        out.appendChild(f);
      });
      el.querySelector('.bm-try-reset').addEventListener('click', function () { ta.value = code; out.hidden = true; out.innerHTML = ''; });
    });
  }

  /* ---------- Styles ---------- */
  var st = document.createElement('style');
  st.textContent =
    '.bm-seq-prog{height:6px;border-radius:6px;background:rgba(120,120,140,.25);margin:8px 0 4px;overflow:hidden}' +
    '.bm-seq-prog i{display:block;height:100%;background:var(--c,var(--accent,#6366f1));border-radius:6px}' +
    '.bm-seq-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px;padding:9px 12px;border:1px solid var(--border,rgba(120,120,140,.3));border-radius:12px;font-size:.88rem;background:rgba(120,120,140,.08)}' +
    '.bm-pages-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px;padding:8px 12px;border:1px solid var(--border,rgba(120,120,140,.3));border-radius:12px;background:var(--card,transparent)}' +
    '.bm-pages-t{font-weight:800;font-size:.9rem}' +
    '.bm-pages-tabs{display:flex;gap:6px;flex-wrap:wrap}' +
    '.bm-page-tab{font:inherit;font-weight:700;min-width:34px;padding:6px 10px;border-radius:9px;border:1px solid var(--border,rgba(120,120,140,.4));background:transparent;color:inherit;cursor:pointer}' +
    '.bm-page-tab.on{background:var(--accent,#4f46e5);color:#fff;border-color:transparent}' +
    '.bm-page-del{font:inherit;border:0;background:rgba(120,120,140,.18);border-radius:9px;padding:6px 9px;cursor:pointer}' +
    '.bm-page-new{font:inherit;font-weight:700;font-size:.85rem;margin-left:auto;padding:6px 12px;border-radius:9px;border:1px dashed var(--accent,#4f46e5);background:transparent;color:var(--accent,#4f46e5);cursor:pointer}' +
    '.bm-seq-parts{margin:8px 0 6px;font-size:.76rem;line-height:1.35;color:var(--muted,#888)}' +
    '.bm-seq-parts div{padding:1px 0}.bm-seq-parts .r{opacity:.65}' +
    '.chapters-grid .chcard.bm-revcard{border:2px solid #d4a017;background:linear-gradient(135deg,rgba(212,160,23,.22),rgba(212,160,23,.06));cursor:pointer}' +
    '.bm-rev-sub{margin:8px 0 2px;font-size:.78rem;line-height:1.5;color:var(--muted,#888)}' +
    '.bm-rev-h{margin:22px 0 10px;font-size:1.05rem}.bm-rev-h small{font-weight:600;color:var(--muted,#888);margin-left:6px}' +
    '.bm-rev-add{border:2px dashed var(--border,rgba(120,120,140,.5));background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;min-height:70px}' +
    '.chcard{position:relative}.bm-rev-del{position:absolute;top:8px;right:8px;font:inherit;border:0;background:rgba(120,120,140,.18);border-radius:8px;padding:4px 7px;cursor:pointer}' +
    '.bm-seq-dots{letter-spacing:3px;color:var(--muted,#888);font-weight:700}' +
    '.bm-seq-next{background:var(--accent,#4f46e5)!important;color:#fff!important;border-color:transparent!important;font-weight:700}' +
    '.mini-ex{margin:16px 0;padding:12px 14px;border:1px solid var(--border,rgba(120,120,140,.35));border-left:5px solid var(--accent,#4f46e5);border-radius:12px;background:rgba(79,70,229,.06)}' +
    '.mini-ex-t{font-weight:800;margin:0 0 6px}' +
    '.mini-ex details{margin-top:8px}' +
    '.mini-ex summary{cursor:pointer;font-weight:700;color:var(--accent,#4f46e5);padding:6px 0}' +
    '.mini-ex details[open] summary{margin-bottom:6px}' +
    '.bm-try{margin:12px 0;border:1px solid var(--border,rgba(120,120,140,.35));border-radius:12px;overflow:hidden;background:var(--card,transparent)}' +
    '.bm-try-h{padding:7px 12px;font-size:.82rem;font-weight:700;color:var(--muted,#888);border-bottom:1px solid var(--border,rgba(120,120,140,.25))}' +
    '.bm-try-code{display:block;width:100%;box-sizing:border-box;border:0;outline:0;resize:vertical;padding:10px 12px;font:14px/1.5 ui-monospace,Consolas,monospace;background:rgba(120,120,140,.1);color:inherit;tab-size:2;white-space:pre;overflow:auto}' +
    '.bm-try-code:focus-visible{box-shadow:inset 0 0 0 2px var(--accent,#4f46e5)}' +
    '.bm-try-bar{display:flex;gap:8px;flex-wrap:wrap;padding:8px 10px}' +
    '.bm-try-run,.bm-try-reset{font:inherit;font-size:.85rem;font-weight:700;padding:7px 12px;border-radius:9px;border:1px solid var(--border,rgba(120,120,140,.4));background:transparent;color:inherit;cursor:pointer}' +
    '.bm-try-run{background:var(--accent,#4f46e5);color:#fff;border-color:transparent}' +
    '.bm-try-out{padding:0 10px 10px}.bm-try-out iframe{display:block}';
  document.head.appendChild(st);
})();
