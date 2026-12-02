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
    ]
  };

  var curSeqId = '';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function chapters(subj) { return (typeof db !== 'undefined' && db[subj]) ? db[subj] : {}; }

  /* Liste ordonnée des entrées d'une matière : [{ch}] ou [{seq, parts:[chapitres existants]}] */
  function plan(subj) {
    var chs = chapters(subj), names = Object.keys(chs), used = {}, out = [];
    (PLAN[subj] || []).forEach(function (it) {
      if (typeof it === 'string') { if (chs[it]) { used[it] = 1; out.push({ ch: it }); } return; }
      var parts = it.parts.filter(function (p) { return chs[p]; });
      parts.forEach(function (p) { used[p] = 1; });
      if (parts.length > 1) out.push({ seq: it, parts: parts });
      else if (parts.length === 1) out.push({ ch: parts[0] });
    });
    names.forEach(function (n) { if (!used[n]) out.push({ ch: n }); });
    return out;
  }
  function seqOf(subj, ch) {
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
          : read === e.parts.length ? '<span class="chcard-badge badge-read">✅ Séquence lue en entier</span>'
          : '<span class="chcard-badge badge-recent">📍 Partie ' + (read + 1) + '/' + e.parts.length + ' à lire</span>';
        var d = document.createElement('div');
        d.className = 'chcard bm-seqcard';
        d.setAttribute('role', 'button'); d.setAttribute('tabindex', '0'); d.setAttribute('data-seq', e.seq.id);
        d.innerHTML = '<div class="chcard-name">' + num + '. ' + e.seq.icon + ' ' + esc(e.seq.name) + '</div>' +
          '<div class="chcard-meta"><span>📚 ' + e.parts.length + ' parties</span><span>📋 ' + nCards + ' cartes</span>' +
          (due > 0 ? '<span style="color:#4f46e5">⏰ ' + due + ' à réviser</span>' : '') + '</div>' +
          '<div class="bm-seq-prog" aria-hidden="true"><i style="width:' + Math.round(read / e.parts.length * 100) + '%"></i></div>' + badge;
        grid.appendChild(d);
      }
    });
    if (addCard) grid.appendChild(addCard);
    grid.addEventListener('click', function (ev) {
      var c = ev.target.closest && ev.target.closest('.bm-seqcard'); if (c) window.goSequence(c.getAttribute('data-seq'));
    });
    grid.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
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
    if (!e) return window.goModeChapters('cours');
    curSeqId = id; curChapter = '';
    var cfg = CFG.find(function (c) { return c.name === curSubject; });
    var firstUnread = -1;
    e.parts.forEach(function (p, i) { if (firstUnread < 0 && !isRead(curSubject, p)) firstUnread = i; });
    var cards = e.parts.map(function (p, i) {
      var due = dueIn(curSubject, p), n = cardsIn(curSubject, p);
      var badge = isRead(curSubject, p) ? '<span class="chcard-badge badge-read">✅ Lue ' + (typeof fmtShortDate === 'function' ? fmtShortDate(chapters(curSubject)[p].lastRead) : '') + '</span>'
        : (i === firstUnread ? '<span class="chcard-badge badge-recent">📍 À lire maintenant</span>' : '<span class="chcard-badge badge-new">🆕 Nouveau</span>');
      return '<div class="chcard" role="button" tabindex="0" data-ch="' + esc(p) + '">' +
        '<div class="chcard-name">Partie ' + (i + 1) + '/' + e.parts.length + ' — ' + esc(p) + '</div>' +
        '<div class="chcard-meta"><span>📋 ' + n + ' carte' + (n > 1 ? 's' : '') + '</span>' +
        (due > 0 ? '<span style="color:#4f46e5">⏰ ' + due + ' à réviser</span>' : '') + '</div>' + badge + '</div>';
    }).join('');
    render('<div class="breadcrumb"><button class="bc-btn" id="bm-seq-back">← ' + (cfg ? cfg.icon + ' ' : '') + esc(curSubject) + '</button></div>' +
      '<div class="page-head"><h1 style="font-size:1.2rem">' + e.seq.icon + ' ' + esc(e.seq.name) + '</h1>' +
      '<p>' + e.parts.length + ' parties, à faire dans l’ordre. À la fin de chaque partie, un bouton te mène à la suivante.</p></div>' +
      '<div class="chapters-grid" style="--c:' + subjectColor(curSubject) + '">' + cards + '</div>');
    document.getElementById('bm-seq-back').onclick = function () { window.goModeChapters('cours'); };
    var grid = document.querySelector('.chapters-grid');
    function open(ev) {
      var c = ev.target.closest && ev.target.closest('.chcard[data-ch]'); if (!c) return;
      if (ev.type === 'keydown') { if (ev.key !== 'Enter' && ev.key !== ' ') return; ev.preventDefault(); }
      window.bmSeqOpen(c.getAttribute('data-ch'));
    }
    grid.addEventListener('click', open); grid.addEventListener('keydown', open);
  };

  window.bmSeqOpen = function (ch) {
    var s = seqOf(curSubject, ch); if (s) curSeqId = s.seq.id;
    curChapter = ch; curTab = 'cours'; chapFrom = 'seq';
    renderChapter();
    window.scrollTo(0, 0);
  };

  var _chapBack = window.chapBack;
  window.chapBack = function () {
    if (chapFrom === 'seq' && curSeqId) return window.goSequence(curSeqId);
    return _chapBack.apply(this, arguments);
  };

  var _renderChapter = window.renderChapter;
  window.renderChapter = function () {
    var r = _renderChapter.apply(this, arguments);
    try {
      var s = chapFrom === 'seq' ? seqOf(curSubject, curChapter) : null;
      var b = document.querySelector('.breadcrumb .bc-btn');
      if (s && b) b.textContent = '← ' + s.seq.icon + ' ' + s.seq.name;
    } catch (e) { /* ignoré */ }
    return r;
  };

  /* ---------- Dans le cours : barre de partie + bouton « Partie suivante » ---------- */
  var _renderTabContent = window.renderTabContent;
  window.renderTabContent = function () {
    var r = _renderTabContent.apply(this, arguments);
    try {
      if (curTab !== 'cours') return r;
      var box = document.getElementById('ws-box'); if (!box) return r;
      var s = seqOf(curSubject, curChapter);
      if (s) {
        var card = box.querySelector('.course-content-card'), body = box.querySelector('#printable-cours');
        if (card && body && !card.querySelector('.bm-seq-bar')) {
          var dots = s.parts.map(function (p, i) { return i === s.index ? '●' : (isRead(curSubject, p) ? '✓' : '○'); }).join(' ');
          var bar = document.createElement('div'); bar.className = 'bm-seq-bar';
          bar.innerHTML = '<span>' + s.seq.icon + ' <strong>' + esc(s.seq.name) + '</strong> · Partie ' + (s.index + 1) + '/' + s.parts.length + '</span><span class="bm-seq-dots" aria-hidden="true">' + dots + '</span>';
          card.insertBefore(bar, body);
        }
        var nav = box.querySelector('.course-next');
        if (nav && !nav.querySelector('.bm-seq-next')) {
          var nx = document.createElement('button'); nx.type = 'button'; nx.className = 'bc-btn bm-seq-next';
          if (s.index < s.parts.length - 1) {
            nx.textContent = '➡️ Partie suivante (' + (s.index + 2) + '/' + s.parts.length + ')';
            nx.onclick = function () { curSeqId = s.seq.id; window.bmSeqOpen(s.parts[s.index + 1]); };
          } else {
            nx.textContent = '🏁 Séquence terminée — retour à la liste';
            nx.onclick = function () { window.goSequence(s.seq.id); };
          }
          nav.insertBefore(nx, nav.firstChild);
          if (s.index > 0) {
            var pv = document.createElement('button'); pv.type = 'button'; pv.className = 'bc-btn';
            pv.textContent = '⬅️ Partie précédente';
            pv.onclick = function () { curSeqId = s.seq.id; window.bmSeqOpen(s.parts[s.index - 1]); };
            nav.appendChild(pv);
          }
        }
      }
      enhanceTry(box);
    } catch (e) { console.warn('[BacMaster] séquences/essais', e); }
    return r;
  };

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
