/* ============================================================
   BacMaster — bm-editor-plus.js
   Compléments de l'éditeur de cours :
   • images : bouton « Image », collage (Ctrl+V) et glisser-déposer, réduites et compressées
     (1000 px max, JPEG) pour ne pas alourdir la synchronisation ; clic sur une image = taille / suppression
   • aperçu en direct (formules LaTeX affichées) : panneau à droite sur grand écran, bascule sur petit écran
   • compteur de mots
   Ne touche pas au moteur d'enregistrement : on déclenche simplement l'évènement « input » de l'éditeur.
   ============================================================ */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const toast = m => { try { showToast(m, 'warn'); } catch (e) { console.warn(m); } };
  const narrowScreen = () => window.matchMedia('(max-width:640px)').matches;
  let previewOn = false, prevTimer = null, imgTarget = null;

  /* ---------- images ---------- */
  function readImage(file) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\//.test(file.type)) return reject(new Error('Ce fichier n’est pas une image.'));
      if (file.size > 20 * 1024 * 1024) return reject(new Error('Image trop lourde (20 Mo maximum).'));
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const MAX = 1000, k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url); resolve(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Impossible de lire cette image.')); };
      img.src = url;
    });
  }
  function caretInEditor(ed) {
    const sel = window.getSelection();
    if (sel && sel.rangeCount && ed.contains(sel.anchorNode)) return;
    const r = document.createRange(); r.selectNodeContents(ed); r.collapse(false);
    sel.removeAllRanges(); sel.addRange(r);
  }
  async function insertFiles(files) {
    const ed = $('editor'); if (!ed) return;
    for (const f of files) {
      try {
        const data = await readImage(f);
        ed.focus(); try { restoreEditorSelection(); } catch (e) { /* ignore */ } caretInEditor(ed);
        document.execCommand('insertHTML', false,
          `<div class="user-graph"><img src="${data}" alt="Image du cours" style="width:70%"><p class="user-graph-caption">Légende (clique pour la modifier)</p></div><p><br></p>`);
        ed.dispatchEvent(new Event('input', { bubbles: true }));
      } catch (err) { toast(err.message || 'Image non insérée.'); }
    }
  }
  const imgFiles = dt => Array.from((dt && dt.files) || []).filter(f => /^image\//.test(f.type));
  // collage d'une image (avant le collage « texte brut » de script.js)
  document.addEventListener('paste', e => {
    const ed = $('editor'); if (!ed || !ed.contains(e.target)) return;
    const f = imgFiles(e.clipboardData); if (!f.length) return;
    e.preventDefault(); e.stopImmediatePropagation(); insertFiles(f);
  }, true);
  document.addEventListener('dragover', e => { const ed = $('editor'); if (ed && ed.contains(e.target) && imgFiles(e.dataTransfer).length) e.preventDefault(); });
  document.addEventListener('drop', e => {
    const ed = $('editor'); if (!ed || !ed.contains(e.target)) return;
    const f = imgFiles(e.dataTransfer); if (!f.length) return;
    e.preventDefault();
    try { const r = document.caretRangeFromPoint(e.clientX, e.clientY); if (r) { const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } } catch (x) { /* ignore */ }
    insertFiles(f);
  });

  /* ---------- barre flottante sur une image ---------- */
  function bar() {
    let b = $('bm-imgbar');
    if (!b) {
      b = document.createElement('div'); b.id = 'bm-imgbar'; b.hidden = true;
      b.innerHTML = '<button type="button" data-rot="-90" title="Tourner à gauche de 90°">⟲ 90°</button><button type="button" data-rot="90" title="Tourner à droite de 90°">⟳ 90°</button><button type="button" data-w="35%">Petite</button><button type="button" data-w="60%">Moyenne</button><button type="button" data-w="100%">Grande</button><button type="button" data-del="1" class="del">🗑 Supprimer</button>';
      b.addEventListener('mousedown', e => e.preventDefault());
      b.addEventListener('click', e => {
        const t = e.target.closest('button'); if (!t || !imgTarget) return;
        const ed = $('editor');
        if (t.dataset.rot) { rotateImg(imgTarget, +t.dataset.rot).then(() => { if (ed) ed.dispatchEvent(new Event('input', { bubbles: true })); }); b.hidden = true; imgTarget = null; return; }
        if (t.dataset.del) { const box = imgTarget.closest('.user-graph') || imgTarget; box.remove(); }
        else imgTarget.style.width = t.dataset.w;
        b.hidden = true; imgTarget = null;
        if (ed) ed.dispatchEvent(new Event('input', { bubbles: true }));
      });
      document.body.appendChild(b);
    }
    return b;
  }
  document.addEventListener('click', e => {
    const ed = $('editor'), b = $('bm-imgbar');
    const img = ed && e.target.tagName === 'IMG' && ed.contains(e.target) ? e.target : null;
    if (!img) { if (b && !e.target.closest('#bm-imgbar')) b.hidden = true; return; }
    imgTarget = img; const bb = bar(), r = img.getBoundingClientRect();
    bb.hidden = false; bb.style.top = Math.max(8, r.top - 46) + 'px'; bb.style.left = Math.max(8, Math.min(window.innerWidth - 300, r.left)) + 'px';
  });
  window.addEventListener('scroll', () => { const b = $('bm-imgbar'); if (b) b.hidden = true; }, true);


  /* ---------- rotation (les pixels sont vraiment tournés : la mise en page suit) ---------- */
  function rotateDataUrl(src, deg) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => {
        const q = ((deg % 360) + 360) % 360, swap = q === 90 || q === 270;
        const c = document.createElement('canvas'); c.width = swap ? im.naturalHeight : im.naturalWidth; c.height = swap ? im.naturalWidth : im.naturalHeight;
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        x.translate(c.width / 2, c.height / 2); x.rotate(q * Math.PI / 180); x.drawImage(im, -im.naturalWidth / 2, -im.naturalHeight / 2);
        try { resolve(c.toDataURL('image/jpeg', 0.85)); } catch (e) { reject(e); }
      };
      im.onerror = () => reject(new Error('image illisible'));
      im.src = src;
    });
  }
  function rotateImg(img, deg) {
    return rotateDataUrl(img.getAttribute('src'), deg).then(d => { img.setAttribute('src', d); }).catch(() => { try { showToast('Impossible de tourner cette image.', 'warn'); } catch (e) { /* ignoré */ } });
  }

  /* ---------- lecture : toucher une image l'ouvre en grand (zoom + rotation) ---------- */
  function openLightbox(srcUrl) {
    let cur = srcUrl, zoom = 1;
    const ov = document.createElement('div'); ov.id = 'bm-lightbox';
    ov.innerHTML = '<div class="lb-top"><button type="button" data-a="rl" aria-label="Tourner à gauche">⟲ 90°</button><button type="button" data-a="rr" aria-label="Tourner à droite">⟳ 90°</button>' +
      '<button type="button" data-a="zo" aria-label="Zoom moins">−</button><button type="button" data-a="zi" aria-label="Zoom plus">＋</button><button type="button" data-a="x" class="lb-x" aria-label="Fermer">✕</button></div>' +
      '<div class="lb-stage"><img alt="Image agrandie"></div>';
    const im = ov.querySelector('img'), stage = ov.querySelector('.lb-stage');
    const apply = () => { im.src = cur; im.style.width = (zoom * 100) + '%'; im.style.maxWidth = zoom > 1 ? 'none' : '100%'; im.style.maxHeight = zoom > 1 ? 'none' : '100%'; };
    const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    ov.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) { if (e.target === stage || e.target === ov) close(); else if (e.target === im) { zoom = zoom > 1 ? 1 : 2; apply(); } return; }
      const a = b.dataset.a;
      if (a === 'x') return close();
      if (a === 'zi') { zoom = Math.min(5, zoom + 0.5); apply(); }
      else if (a === 'zo') { zoom = Math.max(1, zoom - 0.5); apply(); }
      else rotateDataUrl(cur, a === 'rr' ? 90 : -90).then(d => { cur = d; apply(); }).catch(() => {});
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(ov); apply();
  }
  document.addEventListener('click', e => {
    const img = e.target.tagName === 'IMG' ? e.target : null; if (!img) return;
    if (img.closest('#editor, #bm-lightbox, #bm-imgbar, a, button')) return;
    if (!img.closest('.cours-body, .user-graph, .ws-box, .exo-body, .enonce, .correction')) return;
    const src = img.currentSrc || img.getAttribute('src'); if (src && /^data:image\//.test(src)) openLightbox(src);
  });

  /* ---------- touche Tab dans l'éditeur : retrait (comme un vrai traitement de texte) au lieu de quitter le texte ---------- */
  let escHit = false;
  document.addEventListener('keydown', e => {
    const ed = $('editor'); if (!ed || !ed.contains(e.target)) return;
    if (e.key === 'Escape') { escHit = true; return; }
    if (e.key !== 'Tab' || e.ctrlKey || e.altKey || e.metaKey) { escHit = false; return; }
    if (escHit) { escHit = false; return; }                 // Échap puis Tab : on laisse sortir de l'éditeur (clavier / accessibilité)
    const sel = window.getSelection(); if (!sel || !sel.rangeCount) return;
    e.preventDefault();
    const node = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    const cell = node && node.closest('td, th');
    if (cell && ed.contains(cell)) {                         // dans un tableau : cellule suivante / précédente
      const cells = Array.from(cell.closest('table').querySelectorAll('td, th')), i = cells.indexOf(cell), nx = cells[i + (e.shiftKey ? -1 : 1)];
      if (nx) { const r = document.createRange(); r.selectNodeContents(nx); r.collapse(true); sel.removeAllRanges(); sel.addRange(r); return; }
    }
    if (node && node.closest('li') && ed.contains(node.closest('li'))) { document.execCommand(e.shiftKey ? 'outdent' : 'indent'); return; }
    if (e.shiftKey) {                                         // retire jusqu'à 4 espaces juste avant le curseur
      for (let k = 0; k < 4; k++) {
        const r = sel.getRangeAt(0); if (!r.collapsed || r.startContainer.nodeType !== 3 || r.startOffset === 0) break;
        const ch = r.startContainer.textContent[r.startOffset - 1]; if (ch !== '\u00a0' && ch !== ' ') break;
        document.execCommand('delete');
      }
      return;
    }
    document.execCommand('insertHTML', false, '&nbsp;&nbsp;&nbsp;&nbsp;');
  }, true);

  /* ---------- aperçu en direct + compteur de mots ---------- */
  function updatePreview() {
    const ed = $('editor'), pv = $('bm-preview'); if (!ed || !pv || !previewOn) return;
    pv.innerHTML = ed.innerHTML || '<p style="color:var(--muted)">Rien à afficher pour l’instant.</p>';
    pv.querySelectorAll('[contenteditable]').forEach(n => n.removeAttribute('contenteditable'));
    try { typesetMath(pv); } catch (e) { /* MathJax pas prêt */ }
  }
  function updateCount() {
    const ed = $('editor'), b = $('bm-prevbtn'); if (!ed || !b) return;
    const n = (ed.innerText || '').trim().split(/\s+/).filter(Boolean).length;
    b.title = 'Aperçu avec les formules affichées — ' + n + ' mot' + (n > 1 ? 's' : '') + ' · ' + Math.max(1, Math.round(n / 200)) + ' min de lecture';
  }
  function setPreview(on) {
    previewOn = on; document.body.classList.toggle('bm-prev-on', on);
    const btn = $('bm-prevbtn'); if (btn) { btn.classList.toggle('is-on', on); btn.textContent = on ? (narrowScreen() ? '✏️' : '✏️ Éditer') : (narrowScreen() ? '👁' : '👁 Aperçu'); }
    let pv = $('bm-preview');
    if (on && !pv) {
      const ed = $('editor'); if (!ed) return;
      pv = document.createElement('div'); pv.id = 'bm-preview'; pv.className = 'cours-body bm-preview'; ed.parentNode.insertBefore(pv, ed.nextSibling);
    }
    if (pv) pv.hidden = !on;
    if (on) updatePreview();
  }
  document.addEventListener('input', e => {
    if (e.target && e.target.id === 'editor') {
      updateCount(); clearTimeout(prevTimer); prevTimer = setTimeout(updatePreview, 400);
    }
  });
  document.addEventListener('click', e => {
    const p = e.target.closest && e.target.closest('#bm-prevbtn'); if (p) return setPreview(!previewOn);
    const i = e.target.closest && e.target.closest('#bm-imgbtn'); if (i) { const f = $('bm-imgfile'); if (f) f.click(); }
  });

  /* ---------- injection dans le ruban (créé par bm-editor.js à chaque ouverture de l'éditeur) ---------- */
  function inject() {
    const rb = $('bm-ribbon'); if (!rb || $('bm-imgbtn')) return;
    const panel = rb.querySelector('[data-rb-panel="insert"]');
    if (panel) {
      const g = document.createElement('div'); g.className = 'rb-group';
      g.innerHTML = '<div class="rb-row"><button type="button" class="rb-big" id="bm-imgbtn" title="Insérer une photo ou une image (tu peux aussi la coller ou la glisser dans le cours)">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 9"/></svg><span>Image</span></button>' +
        '<input type="file" id="bm-imgfile" accept="image/*" multiple hidden></div><div class="rb-glabel">Images</div>';
      panel.insertBefore(g, panel.firstChild);
      g.querySelector('#bm-imgfile').addEventListener('change', e => { const fs = Array.from(e.target.files || []); e.target.value = ''; insertFiles(fs); });
    }
    const top = rb.querySelector('.rb-top'), sb = $('sbtn');
    if (top && sb) {
      const b = document.createElement('button'); b.type = 'button'; b.id = 'bm-prevbtn'; b.className = 'rb-prev'; b.textContent = narrowScreen() ? '👁' : '👁 Aperçu';
      top.insertBefore(b, sb);
    }
    updateCount();
    if (previewOn) setPreview(true);
  }
  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', inject);

  /* ---------- encadrés (Formule / À retenir / Attention) : on peut enfin les enlever ----------
     • Retour arrière / Suppr dans un encadré vide → l'encadré disparaît
     • Retour arrière au tout début d'un encadré → il redevient du texte normal
     • re-cliquer sur le bouton de l'encadré (curseur dedans) → il redevient du texte normal */
  const BOX_SEL = '.formula-box,.retenir-box,.attention-box';
  const BLOCKS = /^(P|DIV|UL|OL|TABLE|H[1-6]|BLOCKQUOTE|PRE)$/;
  function boxAt(node) {
    const ed = $('editor'); if (!ed || !node) return null;
    const el = node.nodeType === 3 ? node.parentElement : node;
    const b = el && el.closest ? el.closest(BOX_SEL) : null;
    return b && ed.contains(b) ? b : null;
  }
  function placeCaret(el, atStart) {
    const r = document.createRange(), s = window.getSelection();
    r.selectNodeContents(el); r.collapse(!!atStart); s.removeAllRanges(); s.addRange(r);
  }
  function changed() { const ed = $('editor'); if (ed) ed.dispatchEvent(new Event('input', { bubbles: true })); }
  function unwrapBox(box) {
    const hasBlock = [...box.children].some(c => BLOCKS.test(c.nodeName));
    let first;
    if (hasBlock) { first = box.firstElementChild; while (box.firstChild) box.parentNode.insertBefore(box.firstChild, box); box.remove(); }
    else { const p = document.createElement('p'); p.innerHTML = box.innerHTML.trim() ? box.innerHTML : '<br>'; box.replaceWith(p); first = p; }
    if (first) placeCaret(first, true); changed();
  }
  function removeBox(box) {
    const p = document.createElement('p'); p.innerHTML = '<br>'; box.replaceWith(p); placeCaret(p, true); changed();
  }
  document.addEventListener('beforeinput', e => {
    if (e.inputType !== 'deleteContentBackward' && e.inputType !== 'deleteContentForward') return;
    const ed = $('editor'), sel = window.getSelection();
    if (!ed || !sel.rangeCount || !sel.isCollapsed || !ed.contains(sel.anchorNode)) return;
    const box = boxAt(sel.anchorNode); if (!box) return;
    const empty = !box.textContent.replace(/[\u200b\u00a0\s]/g, '') && !box.querySelector('img,table,svg');
    if (empty) { e.preventDefault(); return removeBox(box); }
    if (e.inputType === 'deleteContentBackward') {
      const r = sel.getRangeAt(0), pre = document.createRange(); pre.selectNodeContents(box); pre.setEnd(r.startContainer, r.startOffset);
      if (!pre.toString().replace(/[\u200b\u00a0]/g, '') && !pre.cloneContents().querySelector('img,table,svg')) { e.preventDefault(); unwrapBox(box); }
    }
  }, true);
  // re-clic sur le bouton d'encadré alors que le curseur est déjà dans un encadré = l'enlever
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-rb-box]'); if (!b) return;
    const ed = $('editor'), sel = window.getSelection();
    if (!ed || !sel.rangeCount) return;
    const box = ed.contains(sel.anchorNode) ? boxAt(sel.anchorNode) : null;
    if (box && box.classList.contains(b.dataset.rbBox)) { e.stopImmediatePropagation(); e.preventDefault(); unwrapBox(box); }
  }, true);
})();
