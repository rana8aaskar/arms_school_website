/* ARMS School · Litera Kids — interactive wing experience */
(function () {
  'use strict';

  var DATA = window.ARMS_DATA;
  var S = DATA.school;
  var EXT = ['.jpg', '.png', '.webp'];
  var cache = { play: null, senior: null, all: null };
  var heroCache = { play: null, senior: null };
  var currentWing = null;
  var lightboxList = [];
  var lightboxIndex = 0;
  var galleryOverride = null;
  var galleryMode = 'wing';
  var galleryExpanded = false;
  var heroToken = { play: 0, senior: 0 };
  var galleryToken = { play: 0, senior: 0 };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------- Image probing: lets the school just drop files into images/ ---------- */
  function probeImage(base) {
    return new Promise(function (resolve) {
      var i = 0;
      function next() {
        if (i >= EXT.length) return resolve(null);
        var url = base + EXT[i++];
        var img = new Image();
        img.onload = function () { resolve(url); };
        img.onerror = next;
        img.src = url;
      }
      next();
    });
  }

  function resolveItem(it) {
    if (/\.(jpg|jpeg|png|webp)$/i.test(it.file)) {
      return Promise.resolve({ src: it.file, caption: it.caption });
    }
    return probeImage(it.file).then(function (found) {
      return found ? { src: found, caption: it.caption } : null;
    });
  }

  function loadHero(wing) {
    var token = ++heroToken[wing];
    var custom = galleryOverride && galleryOverride.heroes && galleryOverride.heroes[wing];
    if (heroCache[wing] || custom) {
      heroCache[wing] = heroCache[wing] || custom;
      return applyHero(wing, heroCache[wing]);
    }
    var folder = wing === 'play' ? 'images/playgroup/hero' : 'images/senior/hero';
    probeImage(folder).then(function (url) {
      if (token !== heroToken[wing]) return;
      heroCache[wing] = url;
      if (currentWing === wing) applyHero(wing, url);
    });
  }

  function applyHero(wing, url) {
    var img = $('#heroImage');
    var art = $('#heroArt');
    if (url) {
      img.src = url;
      img.alt = wing === 'play' ? 'Litera Kids play group at ARMS School, Patna' : 'ARMS School campus and students, Patna';
      img.hidden = false;
      art.hidden = true;
    } else {
      img.hidden = true;
      art.hidden = false;
    }
  }

  function getGalleryItems(key) {
    var list = galleryOverride && Array.isArray(galleryOverride[key]) && galleryOverride[key].length
      ? galleryOverride[key] : (key === 'all' ? [] : DATA.gallery[key]);
    return list.slice();
  }

  function loadGallery(wing) {
    if (cache[wing]) return renderGallery(wing);
    var token = ++galleryToken[wing];
    Promise.all(getGalleryItems(wing).map(resolveItem)).then(function (results) {
      if (token !== galleryToken[wing]) return;
      cache[wing] = results.filter(Boolean);
      if (currentWing === wing) renderGallery(wing);
    });
    if (!cache.all && galleryOverride && Array.isArray(galleryOverride.all) && galleryOverride.all.length) {
      Promise.all(galleryOverride.all.map(resolveItem)).then(function (results) {
        if (token !== galleryToken[wing]) return;
        cache.all = results.filter(Boolean);
        if (currentWing === wing) renderGallery(wing);
      });
    }
  }

  function renderGallery(wing) {
    var photos = (cache[wing] || []).slice();
    var allPhotos = cache.all || [];
    var active = galleryMode === 'all' && allPhotos.length ? allPhotos : photos;
    var shown = galleryExpanded ? active : active.slice(0, 9);
    var grid = $('#galleryGrid');
    var controls = $('#galleryControls');
    grid.innerHTML = '';
    controls.innerHTML = '';
    lightboxList = active;

    if (!active.length) {
      for (var s = 0; s < 6; s++) {
        var ph = document.createElement('button');
        ph.type = 'button';
        ph.disabled = true;
        ph.className = 'gallery-item gallery-placeholder';
        var label = wing === 'play' ? 'Add a Litera Kids photo to images/playgroup/' : 'Add an ARMS photo to images/senior/';
        ph.innerHTML = '<span class="ph-ico" aria-hidden="true">' + (wing === 'play' ? '✿' : '◆') + '</span><span>' + esc(label) + '</span>';
        grid.appendChild(ph);
      }
    } else {
      shown.forEach(function (photo, i) {
        var item = document.createElement('button');
        item.type = 'button';
        item.className = 'gallery-item';
        item.setAttribute('aria-label', 'View photo: ' + photo.caption);
        item.innerHTML = '<img src="' + esc(photo.src) + '" alt="' + esc(photo.caption) + '" loading="lazy" />' +
          '<span class="cap">' + esc(photo.caption) + '</span>';
        (function (idx) {
          item.addEventListener('click', function () { openLightbox(idx); });
        })(i);
        grid.appendChild(item);
      });
    }

    $('#galleryCount').textContent = active.length + (active.length === 1 ? ' photo' : ' photos') +
      (shown.length < active.length ? ' · showing ' + shown.length : '');

    if (active.length > shown.length) {
      var more = document.createElement('button');
      more.type = 'button'; more.className = 'btn btn--ghost btn--small';
      more.textContent = 'Show all ' + active.length + ' photos →';
      more.addEventListener('click', function () { galleryExpanded = true; renderGallery(wing); });
      controls.appendChild(more);
    }
    if (galleryExpanded && active.length > 9) {
      var less = document.createElement('button');
      less.type = 'button'; less.className = 'btn btn--ghost btn--small';
      less.textContent = 'Show fewer';
      less.addEventListener('click', function () { galleryExpanded = false; renderGallery(wing); });
      controls.appendChild(less);
    }
    if (allPhotos.length > photos.length) {
      var toggle = document.createElement('button');
      toggle.type = 'button'; toggle.className = 'text-link gallery-all-toggle';
      toggle.textContent = galleryMode === 'all'
        ? '← Back to ' + (wing === 'play' ? 'Litera Kids' : 'Senior Wing') + ' highlights'
        : 'Browse all ' + allPhotos.length + ' school photos →';
      toggle.addEventListener('click', function () {
        galleryMode = galleryMode === 'all' ? 'wing' : 'all';
        galleryExpanded = false;
        renderGallery(wing);
      });
      controls.appendChild(toggle);
    }
    $('#galleryHint').hidden = photos.length >= 3;
  }

  /* ---------- Wing rendering ---------- */
  var ICONS = {
    blocks: '🧱', palette: '🎨', star: '⭐', sun: '☀️',
    book: '📖', compass: '🧭', flask: '🔬', award: '🏅'
  };

  function renderWing(wing) {
    var w = DATA.wings[wing];
    currentWing = wing;
    document.documentElement.setAttribute('data-wing', wing);
    $('.site').setAttribute('data-wing', wing);
    $('#headerSubtitle').textContent = wing === 'play' ? 'Litera Kids · Patna' : 'Senior Wing · Patna';
    $$('.wing-switch-btn').forEach(function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-set-wing') === wing));
    });

    $$('[data-wing-text]').forEach(function (el) {
      var key = el.getAttribute('data-wing-text');
      el.textContent = w[key] || '';
    });

    $('#heroStats').innerHTML = w.stats.map(function (st) {
      return '<div class="hero-stat"><strong>' + esc(st.value) + '</strong><span>' + esc(st.label) + '</span></div>';
    }).join('');

    var artScene = $('#heroArtScene');
    if (wing === 'play') {
      artScene.className = 'hero-art-scene scene-play';
      artScene.innerHTML = '<span class="cloud"></span><div class="sun-face"><span class="sun-smile"></span></div>' +
        '<div class="toy-blocks"><i></i><i></i><i></i></div><span class="sparkle s1">✦</span>' +
        '<span class="sparkle s2">✦</span><span class="balloon"></span>';
    } else {
      artScene.className = 'hero-art-scene scene-senior';
      artScene.innerHTML = '<div class="crest"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
        '<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="1.5"/>' +
        '<path d="M11 29c4.2-5.6 8.4-5.6 13 0 4.6-5.6 8.8-5.6 13 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M24 10v13M19 15l5-5 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg><span>ARMS<br/>SCHOOL</span><small>Est. 2004 · Patna</small></div><span class="rule"></span>';
    }

    $('#aboutHighlights').innerHTML = w.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('');
    $('#programsKicker').textContent = wing === 'play' ? 'EARLY YEARS PROGRAMMES' : 'ACADEMIC PROGRAMMES';
    $('#programsGrid').innerHTML = w.programs.map(function (p) {
      return '<article class="program-card"><span class="program-icon" aria-hidden="true">' + (ICONS[p.icon] || '✦') +
        '</span><span class="program-tag">' + esc(p.tag) + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.desc) + '</p></article>';
    }).join('');
    $('#dayTimeline').innerHTML = w.day.map(function (d) {
      return '<article class="timeline-item"><span class="timeline-time">' + esc(d.time) + '</span><h3>' +
        esc(d.title) + '</h3><p>' + esc(d.desc) + '</p></article>';
    }).join('');
    $('#noticeList').innerHTML = w.notices.map(function (n) {
      return '<article class="notice-card"><div class="notice-meta"><span class="notice-tag">' + esc(n.tag) +
        '</span><span class="notice-date">' + esc(n.date) + '</span></div><p>' + esc(n.text) + '</p></article>';
    }).join('');
    $('#docList').innerHTML = DATA.admissionDocs.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('');
    $('#quoteGrid').innerHTML = DATA.testimonials.map(function (t) {
      return '<blockquote class="quote-card" style="margin:0"><span class="quote-mark" aria-hidden="true">“</span><p>' +
        esc(t.quote) + '</p><footer>' + esc(t.by) + ' · ' + esc(t.source) + '</footer></blockquote>';
    }).join('');
    $('#hoursNote').textContent = S.hoursNote;

    loadHero(wing);
    loadGallery(wing);
    setAssistantChips(wing);
  }

  function showGateway() {
    currentWing = null;
    document.documentElement.setAttribute('data-wing', 'home');
    $('#gateway').hidden = false;
    $('#site').hidden = true;
    $('#assistant').hidden = true;
    $('#assistantFab').setAttribute('aria-expanded', 'false');
  }

  function showSite(wing, updateHash) {
    $('#gateway').hidden = true;
    $('#site').hidden = false;
    renderWing(wing);
    if (updateHash) {
      var h = wing === 'play' ? '#litera-kids' : '#senior-wing';
      if (location.hash !== h) history.replaceState(null, '', h);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function syncFromHash() {
    var h = (location.hash || '').toLowerCase();
    if (h === '#litera-kids' || h === '#play' || h === '#playgroup') showSite('play', false);
    else if (h === '#senior-wing' || h === '#senior') showSite('senior', false);
    else showGateway();
  }

  /* ---------- Class Finder ---------- */
  function findClass() {
    var age = parseInt($('#ageInput').value, 10);
    var out = $('#finderResult');
    if (isNaN(age) || age < 2 || age > 17) {
      out.innerHTML = '<strong>Please enter an age between 2 and 17</strong><span>We will suggest the best starting class.</span>';
      return;
    }
    var match = DATA.classGuide.filter(function (g) { return age >= g.min && age < g.max; })[0] ||
      DATA.classGuide[DATA.classGuide.length - 1];
    out.innerHTML = '<strong>' + esc(match.className) + '</strong><span>' + esc(match.note) +
      '</span><span class="finder-wing">' + (match.wing === 'play' ? 'Litera Kids · Play Group Wing' : 'ARMS Senior Wing · CBSE') +
      '</span> <button type="button" class="text-link" id="finderEnquire" style="border:0;background:none;padding:0;font-size:.84rem;cursor:pointer">Enquire for this class →</button>';
    $('#finderEnquire').addEventListener('click', function () {
      if (currentWing !== match.wing) showSite(match.wing, true);
      var sel = $('#wingChoice');
      var opt = Array.prototype.find.call(sel.options, function (o) {
        return match.wing === 'play' ? /Litera Kids/.test(o.value) : /Senior Wing/.test(o.value);
      });
      if (opt) sel.value = opt.value;
      $('#childAgeForm').value = age;
      $('#admissions').scrollIntoView({ behavior: 'smooth' });
      setTimeout(function () { $('#parentName').focus(); }, 450);
    });
  }

  /* ---------- Enquiry form -> WhatsApp ---------- */
  function submitEnquiry(e) {
    e.preventDefault();
    var err = $('#formError');
    var name = $('#parentName').value.trim();
    var phone = $('#parentPhone').value.replace(/\D/g, '');
    var wing = $('#wingChoice').value;
    err.textContent = '';
    if (!name) { err.textContent = 'Please enter your name.'; $('#parentName').focus(); return; }
    if (phone.length < 10) { err.textContent = 'Please enter a valid 10-digit mobile number.'; $('#parentPhone').focus(); return; }
    if (!wing) { err.textContent = 'Please choose a wing or class.'; $('#wingChoice').focus(); return; }
    var age = $('#childAgeForm').value.trim();
    var msg = $('#enquiryMessage').value.trim();
    var text = [
      'Hello ARMS School, Patna! I would like to enquire about admission.',
      'Parent/Guardian: ' + name,
      'Mobile: ' + phone,
      'Wing / Class: ' + wing,
      age ? "Child's age: " + age : '',
      msg ? 'Message: ' + msg : ''
    ].filter(Boolean).join('\n');
    window.open('https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    err.style.color = 'var(--accent)';
    err.textContent = 'Your enquiry is ready in WhatsApp — just tap Send. You can also call ' + S.phone + '.';
  }

  /* ---------- Smart Assistant ---------- */
  var CHIPS = {
    play: ['Play Group age?', 'Timings', 'Documents', 'Book a visit', 'Photos & activities'],
    senior: ['Classes offered?', 'Timings', 'Documents', 'Book a visit', 'Facilities']
  };

  function addMessage(text, who) {
    var box = $('#assistantMessages');
    var div = document.createElement('div');
    div.className = 'msg msg--' + who;
    if (who === 'bot') div.innerHTML = text;
    else div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function answer(question) {
    var q = question.toLowerCase();
    var link = '<a href="#admissions">Admission form</a>';
    if (/age|play group|nursery|prep|kg|class|which/.test(q)) {
      if (currentWing === 'play') {
        return 'Litera Kids welcomes little ones from <strong>Play Group (around 2 years)</strong> through <strong>Nursery, Prep and Senior KG</strong>, before they move to Class I in the Senior Wing. Try the <a href="#classFinder">Smart Class Finder</a> for age-wise guidance!';
      }
      return 'ARMS School offers <strong>Play Group to Class X</strong>: Litera Kids for the early years and Classes I–X in the Senior Wing (CBSE, English medium, co-ed). Try the <a href="#classFinder">Smart Class Finder</a> for age-wise guidance.';
    }
    if (/time|hour|open|schedule/.test(q)) return esc(S.hoursNote) + ' Call <a href="' + S.phoneHref + '">' + S.phone + '</a> to confirm.';
    if (/doc|paper|certificate|aadhaar|admission required/.test(q)) return 'Usually required: ' + DATA.admissionDocs.join('; ') + '. The office confirms the final list. ' + link + '.';
    if (/visit|admission|apply|enquir|fee|seat/.test(q)) return 'Admission enquiries are open! Use ' + link + ' (it composes a WhatsApp message), call <a href="' + S.phoneHref + '">' + S.phone + '</a>, or email <a href="mailto:' + S.email + '">' + S.email + '</a>. Fee details are shared by the office.';
    if (/photo|picture|gallery|social|instagram|facebook/.test(q)) return 'Scroll to the <a href="#gallery">Gallery</a> for campus photos, and follow us on <a href="' + S.facebook + '" target="_blank" rel="noopener">Facebook</a> and <a href="' + S.instagram + '" target="_blank" rel="noopener">Instagram @armsschool23</a>.';
    if (/facilit|lab|library|sport|dance|music|activity|activities/.test(q)) return currentWing === 'play'
      ? 'Litera Kids focuses on play-based learning, rhymes, stories, art & craft, music, movement, outdoor play and a safe, caring space.'
      : 'Parents highlight our dance, music and sports activities, clean and safe environment, library, labs and parking. See <a href="#life">Life at School</a>.';
    if (/where|address|location|map|direction|patna|ashiana/.test(q)) return esc(S.address) + '. <a href="' + S.maps + '" target="_blank" rel="noopener">Open in Google Maps</a>.';
    if (/contact|phone|call|whatsapp|email/.test(q)) return 'Call / WhatsApp <a href="' + S.phoneHref + '">' + S.phone + '</a>, or email <a href="mailto:' + S.email + '">' + S.email + '</a>.';
    if (/board|cbse|medium|co-ed/.test(q)) return 'ARMS School is a <strong>CBSE</strong>, <strong>English-medium</strong>, <strong>co-educational</strong> private day school, established in 2004.';
    if (/wing|switch|play group|senior/.test(q)) return 'Use the <strong>Litera Kids / Senior Wing</strong> switch at the top to change the whole site between the playful early-years experience and the senior school experience.';
    return 'I can help with classes and age criteria, admission documents, timings, facilities, photos, contact details and directions. You can also call <a href="' + S.phoneHref + '">' + S.phone + '</a> or open <a href="#admissions">Admissions</a>.';
  }

  function setAssistantChips(wing) {
    $('#assistantChips').innerHTML = CHIPS[wing].map(function (c) {
      return '<button type="button" data-chip="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
    $$('#assistantChips button').forEach(function (b) {
      b.addEventListener('click', function () {
        askAssistant(b.getAttribute('data-chip'));
      });
    });
  }

  function askAssistant(text) {
    addMessage(text, 'user');
    setTimeout(function () { addMessage(answer(text), 'bot'); }, 180);
  }

  /* ---------- Lightbox ---------- */
  function openLightbox(i) {
    lightboxIndex = i;
    updateLightbox();
    $('#lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function updateLightbox() {
    var p = lightboxList[lightboxIndex];
    if (!p) return;
    $('#lightboxImg').src = p.src;
    $('#lightboxImg').alt = p.caption;
    $('#lightboxCaption').textContent = p.caption + '  (' + (lightboxIndex + 1) + ' / ' + lightboxList.length + ')';
  }
  function closeLightbox() {
    $('#lightbox').hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------- Wire up events ---------- */
  function init() {
    $('#year').textContent = new Date().getFullYear();

    $$('[data-enter-wing]').forEach(function (b) {
      b.addEventListener('click', function () { showSite(b.getAttribute('data-enter-wing'), true); });
    });
    $$('[data-set-wing]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); showSite(b.getAttribute('data-set-wing'), true); });
    });
    $$('[data-wing-home]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        history.replaceState(null, '', location.pathname + location.search);
        showGateway();
      });
    });

    $$('#siteNav a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () {
        $('#siteNav').classList.remove('is-open');
        $('#menuToggle').setAttribute('aria-expanded', 'false');
      });
    });
    $('#menuToggle').addEventListener('click', function () {
      var open = $('#siteNav').classList.toggle('is-open');
      this.setAttribute('aria-expanded', String(open));
    });
    window.addEventListener('scroll', function () {
      $('#siteHeader').classList.toggle('is-scrolled', window.scrollY > 12);
    }, { passive: true });

    $('#findClassBtn').addEventListener('click', findClass);
    $('#ageInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); findClass(); } });
    $('#enquiryForm').addEventListener('submit', submitEnquiry);

    $('#assistantFab').addEventListener('click', function () {
      var open = $('#assistant').hidden;
      $('#assistant').hidden = !open;
      this.setAttribute('aria-expanded', String(open));
      if (open) {
        if (!$('#assistantMessages').children.length) {
          addMessage('Namaste! 👋 I am your ARMS School helper. Ask me about classes, admissions, timings, documents or campus life.', 'bot');
        }
        $('#assistantInput').focus();
      }
    });
    $('#assistantClose').addEventListener('click', function () {
      $('#assistant').hidden = true;
      $('#assistantFab').setAttribute('aria-expanded', 'false');
    });
    $('#assistantForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#assistantInput').value.trim();
      if (!v) return;
      $('#assistantInput').value = '';
      askAssistant(v);
    });

    $('#lightboxClose').addEventListener('click', closeLightbox);
    $('#lightboxPrev').addEventListener('click', function () {
      lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length; updateLightbox();
    });
    $('#lightboxNext').addEventListener('click', function () {
      lightboxIndex = (lightboxIndex + 1) % lightboxList.length; updateLightbox();
    });
    $('#lightbox').addEventListener('click', function (e) { if (e.target === this) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if ($('#lightbox').hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') $('#lightboxPrev').click();
      if (e.key === 'ArrowRight') $('#lightboxNext').click();
    });

    window.addEventListener('hashchange', syncFromHash);

    /* Optional custom photo list: images/gallery.json (only over http) */
    if (/^https?:$/.test(location.protocol)) {
      fetch('images/gallery.json').then(function (r) { return r.ok ? r.json() : null; })
        .then(function (json) {
          if (json && (json.play || json.senior)) {
            galleryOverride = json;
            cache = { play: null, senior: null, all: null };
            heroCache = { play: null, senior: null };
            if (currentWing) { loadHero(currentWing); loadGallery(currentWing); }
          }
        }).catch(function () {});
    }

    findClass();
    syncFromHash();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
