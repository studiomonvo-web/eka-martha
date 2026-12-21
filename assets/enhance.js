/* Eka Martha — site enhancement layer
   Adds "Preferred markets" (region/niche switch), a LinkedIn card, and the Resume (Full-Time / Freelance)
   straight from the CV content, plus the real LinkedIn link. Injected before the site footer so it sits
   inside the existing layout without touching the React tree. */

(function () {
  'use strict';

  var LINKEDIN = 'https://www.linkedin.com/in/eka-martha-ayu-vitalocha-33b369279/';
  var LINKEDIN_VANITY = 'eka-martha-ayu-vitalocha-33b369279';
  var ROOT = document.getElementById('root');
  if (!ROOT) return; // only runs on the SPA landing page

  /* keep any LinkedIn badge pointed at the real profile */
  function fixLinkedIn() {
    var links = document.querySelectorAll('a[aria-label="LinkedIn"], a[href="#"]');
    Array.prototype.forEach.call(links, function (a) {
      var isLi = a.getAttribute('aria-label') === 'LinkedIn' || /linkedin/i.test(a.textContent || '');
      if (isLi && (a.getAttribute('href') === '#' || !a.getAttribute('href'))) {
        a.setAttribute('href', LINKEDIN);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noreferrer');
      }
    });
  }

  /* add a LinkedIn button to the top navigation bar */
  function fixNavbar() {
    var bar = document.querySelector('.navigation-bar');
    if (!bar || bar.querySelector('.em-nav-linkedin')) return;
    var a = document.createElement('a');
    a.className = 'em-nav-linkedin';
    a.href = LINKEDIN;
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.setAttribute('aria-label', 'LinkedIn');
    a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg><span>LinkedIn</span>';
    bar.appendChild(a);
  }

  var REGIONS = {
    worldwide: {
      line: 'Open to remote roles and freelance projects worldwide — comfortable across UK, EU and US time zones.',
      points: [
        'All countries are available; the niche switches instantly to match your search.',
        'Async-first remote collaboration (email, Zoom, Slack).'
      ]
    },
    uk: {
      line: 'Open to UK remote roles and contracts — working-hours overlap with GMT / BST.',
      points: [
        'Familiar with GBP and international Telegraphic Transfer (TT) transactions and supporting-document checks.',
        'Clear written English updates that a UK manager can forward as-is.'
      ]
    },
    us: {
      line: 'Open to US remote roles and contracts — overlap with EST / PST working hours.',
      points: [
        'Experienced with USD transactions and cross-currency processing.',
        'Async reporting your team can act on without a call.'
      ]
    },
    eu: {
      line: 'Open to EU remote roles and contracts — overlap with CET working hours.',
      points: [
        'Experienced with EUR and multi-currency transactions.',
        'SOP-driven, detail-focused delivery.'
      ]
    }
  };

  var CV = {
    full: {
      tab: 'Full-Time',
      pdf: 'assets/Eka%20Martha%20Ayu%20Vitalocha%20Full%20Time%20CV.pdf',
      headline: 'Banking Operations Specialist',
      summary: 'Banking operations professional with 10+ years of experience at PT Bank Mandiri (Persero) Tbk, covering branch operations, transaction processing, international transfers, foreign exchange, reconciliation, and quality control. Experienced in handling high-volume priority-customer transactions, verifying international transfer documents, and matching cross-currency transaction results against Treasury calculations. Former Teller Coordinator with experience in operational control and junior staff guidance.',
      groups: [
        { title: 'Core Competencies', chips: ['Banking and Branch Operations', 'International Telegraphic Transfer (TT) Processing', 'Foreign Exchange (FX) Transactions', 'Cross-Currency Transaction Processing', 'Treasury Calculation Verification', 'Transaction Posting and Processing', 'Cash Handling and Cash Balancing', 'Transaction Reconciliation', 'Document Verification', 'Discrepancy Investigation', 'Daily Transaction Quality Control', 'Operational Risk and Procedure Compliance', 'Priority Customer Transaction Handling', 'Customer Acquisition and Direct Marketing', 'Teller Operations and Staff Guidance', 'Microsoft Excel: IF, COUNTIF, VLOOKUP, IFERROR, Pivot Tables, Conditional Formatting, Sorting and Filtering', 'Google Sheets', 'Microsoft Word and Outlook'] },
        { title: 'Professional Experience', items: [
          '<strong>Teller</strong> — PT Bank Mandiri (Persero) Tbk · Surabaya, Indonesia · June 2026 – Present: high-volume transactions for individual, business, key & priority customers in a Class 1 branch; independently process international Telegraphic Transfer (TT) transactions, reviewing supporting documents and posting per SOP; cross-currency transactions (incl. USD-to-JPY) using middle exchange rates, verified against Treasury calculations; 100+ transactions/day for key & priority customers on busy days; backup for the FX dealing workflow when the Branch Operations Manager is unavailable or occupied (the manager normally conducts the rate deal); customer acquisition through direct outreach and face-to-face promotion of Bank Mandiri products, with a daily target of one new customer when transaction workload permits; weekend promotional booths.',
          '<strong>Teller Coordinator</strong> · June 2022 – May 2026: coordinated daily teller operations; twice-daily quality-control reviews checking transaction records, supporting documents and cash positions; reviewed reconciliation results, identified discrepancies and coordinated follow-up; guided six junior tellers plus 5+ short-term OJT trainees; supported transaction monitoring and operational discipline.',
          '<strong>Permanent Teller</strong> · January 2020 – May 2022: daily cash and non-cash transactions, cash balancing and reconciliation of personal transactions; foreign-currency and transfer-related services; acting Teller Coordinator when absent; assisted junior tellers with Bank Mandiri SOPs.',
          '<strong>Contract Teller</strong> · December 2016 – December 2019: daily teller transactions (cash deposits, withdrawals, other customer banking services), cash balancing and reconciliation; basic Telegraphic Transfer (TT) and foreign-currency buy/sell; high-value customer transactions under operational procedures.',
          '<strong>Kriya Mandiri</strong> · June 2015 – November 2016: assisted the Teller Coordinator preparing cash for handover to Bank Mandiri Cash-in-Transit (CIT); accompanied cash deliveries to the CIT office with police escort; applied SOPs and began posting customer transactions.'
        ] },
        { title: 'Education', items: ['Bachelor of Management (S1 Management) — Universitas Hayam Wuruk Perbanas, Surabaya, Indonesia. Graduated 2015 · GPA 3.70/4.00 (Cum Laude).'] },
        { title: 'Achievement', items: ['1st Place — National Frontliner Championship (NFC) 2021, PT Bank Mandiri (Persero) Tbk.'] },
        { title: 'Additional Information', items: [
          'More than 10 years of experience in banking operations.',
          'Experienced in transaction quality control, reconciliation, and operational procedure compliance.',
          'Experienced in supporting and guiding junior teller staff.',
          'Familiar with international banking transactions and foreign-currency processing.'
        ] }
      ]
    },
    freelance: {
      tab: 'Freelance',
      pdf: 'assets/Eka%20Martha%20Ayu%20Vitalocha%20Freelance%20CV.pdf',
      headline: 'Data Entry & Reconciliation Specialist',
      summary: 'Banking operations professional with 10+ years of experience at PT Bank Mandiri (Persero) Tbk. Experienced in transaction processing, data and document verification, reconciliation, cash balancing, and discrepancy investigation. Skilled in reviewing financial records, identifying inconsistencies, and maintaining accurate transaction documentation. Familiar with Microsoft Excel formulas, data organization, and operational reporting.',
      groups: [
        { title: 'Core Skills', chips: ['Data Entry and Transaction Processing', 'Data Verification and Validation', 'Financial Record Reconciliation', 'Document Review and Verification', 'Discrepancy Identification and Investigation', 'Cash Balancing', 'Transaction Monitoring', 'Data Cleaning and Data Organization', 'Administrative Support', 'Operational Reporting', 'Microsoft Excel: IF, COUNTIF, VLOOKUP, IFERROR, Pivot Tables, Conditional Formatting, Sorting and Filtering', 'Google Sheets', 'Microsoft Word', 'Microsoft Outlook'] },
        { title: 'Professional Experience', items: [
          '<strong>PT Bank Mandiri (Persero) Tbk — Teller, Surabaya</strong> (June 2026 – Present): high-volume transactions for individual, business, key & priority customers while following operational procedures; international Telegraphic Transfer (TT) with supporting-document verification before posting; cross-currency transactions incl. conversions, posting and verification against Treasury calculations; 100+ transactions/day for key & priority customers while maintaining accuracy; support FX dealing workflow when the Branch Operations Manager is unavailable or occupied; customer acquisition through direct outreach and face-to-face promotion, daily target of one new customer when workload permits; weekend promotional events and acquisition booths when assigned.',
          '<strong>Teller Coordinator</strong> (June 2022 – May 2026): twice-daily quality-control reviews to identify errors and ensure compliance; reviewed transaction records, supporting documents, cash positions and reconciliation results; identified discrepancies, investigated causes and coordinated corrective follow-up; guided six junior tellers plus more than five short-term OJT trainees in daily operations, transaction procedures and service standards.',
          '<strong>Permanent Teller</strong> (January 2020 – May 2022): daily teller transactions incl. cash handling, cash balancing and transaction reconciliation; foreign-currency and transfer-related services per banking procedures; acting Teller Coordinator when absent; assisted junior tellers in understanding and following Bank Mandiri SOPs.',
          '<strong>Contract Teller</strong> (December 2016 – December 2019): daily teller transactions and customer cash/non-cash services; daily cash balancing and reconciliation of personal transactions; basic Telegraphic Transfer (TT) and foreign-currency buy/sell; high-value customer transactions following banking procedures.',
          '<strong>Kriya Mandiri</strong> (June 2015 – November 2016): supported cash preparation for handover to Bank Mandiri Cash-in-Transit (CIT); accompanied cash deliveries with police escort; applied SOPs and began posting customer transactions.'
        ] },
        { title: 'Selected Portfolio Projects', items: [
          'Transaction Register Review — reviewed sample transaction records, separated matched records from items needing investigation, and documented findings.',
          'Document Verification — checked sample supporting documents for completeness and consistency; organized verification results for administrative review.',
          'Expense Verification — reviewed sample expense claims and categorized them as approved, rejected, or requiring additional information; summarized claim values and results.'
        ] },
        { title: 'Education', items: ['Bachelor of Management (S1 Management) — Universitas Hayam Wuruk Perbanas, Surabaya, Indonesia. Graduated 2015 · GPA 3.70/4.00 (Cum Laude).'] },
        { title: 'Achievement', items: ['1st Place — National Frontliner Championship (NFC) 2021, PT Bank Mandiri (Persero) Tbk.'] },
        { title: 'Additional Information', items: [
          'More than 10 years of banking operations experience.',
          'Experienced in handling confidential financial and customer information.',
          'Familiar with structured operational procedures, transaction documentation, and accuracy checks.',
          'Open to remote and freelance opportunities.'
        ] }
      ]
    }
  };

  function esc(s) { return s; } // our strings are authored, trusted HTML

  function chipsHtml(list) {
    return '<div class="em-chips">' + list.map(function (c) { return '<span class="em-chip">' + c + '</span>'; }).join('') + '</div>';
  }
  function itemsHtml(list) {
    return '<ul>' + list.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
  }

  function sectionHtml() {
    return '' +
      '<div class="em-wrap">' +

        '<div class="em-block">' +
          '<p class="em-kicker">Remote-ready · available worldwide</p>' +
          '<h2 class="em-title">Preferred markets</h2>' +
          '<p class="em-lede">Recruiters: pick a market and the profile tailors itself. Every country is available — the niche switches instantly.</p>' +
          '<div class="em-regions" id="em-regions"></div>' +
          '<p class="em-region-text" id="em-region-line"></p>' +
          '<ul class="em-region-list" id="em-region-points"></ul>' +
        '</div>' +

        '<div class="em-block">' +
          '<div class="em-linkedin-embed" id="em-linkedin-embed">' +
            /* Official LinkedIn profile badge embed: when platform.linkedin.com is live,
               it renders the real LinkedIn preview card here and hides the fallback below. */
            '<div class="badge-base LI-profile-badge" data-locale="en_US" data-size="medium" data-theme="light" data-type="HORIZONTAL" data-vanity="' + LINKEDIN_VANITY + '" data-version="v1"><a class="badge-base__link LI-simple-link" href="' + LINKEDIN + '" target="_blank" rel="noreferrer">Eka Martha Ayu Vitalocha</a></div>' +
          '</div>' +
          '<div class="em-linkedin-card" id="em-linkedin-fallback">' +
            '<a class="em-avatar-link" href="' + LINKEDIN + '" target="_blank" rel="noreferrer" aria-label="Eka Martha Ayu Vitalocha on LinkedIn"><img class="em-avatar" src="assets/profile.jpg" alt="Eka Martha Ayu Vitalocha"></a>' +
            '<div class="em-li-body">' +
              '<a class="em-name" href="' + LINKEDIN + '" target="_blank" rel="noreferrer">Eka Martha Ayu Vitalocha</a>' +
              '<p class="em-headline">Banking Operations Specialist · Transaction Processing &amp; Reconciliation · Remote (UK · US · Worldwide)</p>' +
              '<p class="em-stat">PT Bank Mandiri (Persero) Tbk · Surabaya, Indonesia</p>' +
            '</div>' +
            '<a class="em-btn em-li-btn" href="' + LINKEDIN + '" target="_blank" rel="noreferrer">View profile</a>' +
          '</div>' +
        '</div>' +

        '<div class="em-block">' +
          '<p class="em-kicker">Resume</p>' +
          '<h2 class="em-title">Two versions, same experience</h2>' +
          '<p class="em-lede">Full-Time for permanent remote roles, Freelance for contract work. Read it below or download the PDF.</p>' +
          '<div class="em-tabs" id="em-tabs"></div>' +
          '<div class="em-cv" id="em-cv"></div>' +
          '<div class="em-downloads">' +
            '<a class="em-btn" href="' + CV.full.pdf + '" download>Download Full-Time CV (PDF)</a>' +
            '<a class="em-btn em-btn-ghost" href="' + CV.freelance.pdf + '" download>Download Freelance CV (PDF)</a>' +
          '</div>' +
        '</div>' +

      '</div>';
  }

  var region = 'worldwide';
  var cvKey = 'full';

  /* retrigger the CSS fade on tab/region switch (cheap, no library) */
  function fade(el) {
    if (!el) return;
    el.classList.remove('em-fade');
    void el.offsetWidth; // restart animation
    el.classList.add('em-fade');
  }

  /* LinkedIn official profile-badge embed.
     LinkedIn blocks direct <iframe> embedding of profile pages (X-Frame-Options: sameorigin)
     and retired the badge script (profile.js -> 404), so: load the official script once,
     and if/when it renders a real badge iframe, swap it in for the preview-style fallback card. */
  function watchLinkedInBadge() {
    var box = document.getElementById('em-linkedin-embed');
    if (!box || box.getAttribute('data-em-li-watch')) return;
    box.setAttribute('data-em-li-watch', '1');
    var check = function () {
      if (box.querySelector('iframe')) {
        var sec = document.getElementById('em-extra');
        if (sec) sec.classList.add('em-li-embed-on');
        obs.disconnect();
      }
    };
    var obs = new MutationObserver(check);
    obs.observe(box, { childList: true, subtree: true });
    check();
  }

  function loadLinkedInBadge() {
    watchLinkedInBadge();
    if (document.getElementById('li-badge-script')) return;
    var s = document.createElement('script');
    s.id = 'li-badge-script';
    s.src = 'https://platform.linkedin.com/badges/js/profile.js';
    s.async = true;
    s.defer = true;
    s.type = 'text/javascript';
    s.onload = function () { if (window.LIRenderAll) window.LIRenderAll(); watchLinkedInBadge(); };
    s.onerror = function () { /* badge unavailable: preview-style fallback card stays */ };
    document.head.appendChild(s);
  }

  function renderRegion() {
    var r = REGIONS[region];
    var line = document.getElementById('em-region-line');
    var pts = document.getElementById('em-region-points');
    if (line) line.textContent = r.line;
    if (pts) pts.innerHTML = r.points.map(function (p) { return '<li>' + p + '</li>'; }).join('');
    var box = document.getElementById('em-regions');
    if (box) Array.prototype.forEach.call(box.children, function (b) {
      b.classList.toggle('on', b.getAttribute('data-region') === region);
    });
    fade(line); fade(pts);
  }

  function renderCV() {
    var c = CV[cvKey];
    var el = document.getElementById('em-cv');
    if (!el) return;
    var html = '<p class="em-cv-headline">' + c.headline + '</p>';
    html += '<p class="em-cv-summary">' + c.summary + '</p>';
    c.groups.forEach(function (g) {
      html += '<div class="em-group"><h3>' + g.title + '</h3>';
      html += g.chips ? chipsHtml(g.chips) : itemsHtml(g.items);
      html += '</div>';
    });
    el.innerHTML = html;
    fade(el);
    var tabs = document.getElementById('em-tabs');
    if (tabs) Array.prototype.forEach.call(tabs.children, function (b) {
      b.classList.toggle('on', b.getAttribute('data-cv') === cvKey);
    });
  }

  function build() {
    var sec = document.createElement('section');
    sec.id = 'em-extra';
    sec.className = 'em-extra';
    sec.innerHTML = sectionHtml();

    var regions = sec.querySelector('#em-regions');
    Object.keys(REGIONS).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'em-region';
      b.setAttribute('data-region', k);
      b.textContent = k === 'uk' ? 'United Kingdom' : k === 'us' ? 'United States' : k === 'eu' ? 'Europe' : 'Worldwide';
      b.addEventListener('click', function () { region = k; renderRegion(); });
      regions.appendChild(b);
    });

    var tabs = sec.querySelector('#em-tabs');
    Object.keys(CV).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'em-tab';
      b.setAttribute('data-cv', k);
      b.textContent = CV[k].tab;
      b.addEventListener('click', function () { cvKey = k; renderCV(); });
      tabs.appendChild(b);
    });

    renderRegion();
    renderCV();
    loadLinkedInBadge();
    return sec;
  }

  /* Expertise tools (Excel / Word / Outlook / Sheets): icon-only instead of text chips.
     Original names stay available as tooltip + aria-label. */
  var TOOL_ICONS = {
    'Microsoft Excel': '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="9" fill="#217346"/><rect x="27" y="10" width="12" height="12" rx="2" fill="#fff"/><path d="M27 16h12M33 10v12" stroke="#217346" stroke-width="1.6"/><text x="17" y="35" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="23" font-weight="700" fill="#fff">X</text></svg>',
    'Microsoft Word': '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="9" fill="#2b579a"/><path d="M10 15l5 18 6-13 6 13 5-18" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 36h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/></svg>',
    'Microsoft Outlook': '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="9" fill="#0f6cbd"/><text x="24" y="34" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="25" font-weight="700" fill="#fff">O</text><path d="M15 37l9-6 9 6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/></svg>',
    'Google Sheets': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 4h15l9 9v31H13z" fill="#188038"/><path d="M28 4l9 9h-9z" fill="#34a853"/><path d="M18 23h14M18 30h14M18 37h14M25 23v14" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>'
  };

  function initToolIcons() {
    Array.prototype.forEach.call(document.querySelectorAll('#expertise .chip'), function (chip) {
      if (chip.getAttribute('data-em-tool')) return;
      var name = chip.textContent.trim();
      var icon = TOOL_ICONS[name];
      if (!icon) return;
      chip.setAttribute('data-em-tool', '1');
      chip.setAttribute('aria-label', name);
      chip.title = name;
      chip.classList.add('em-tool-chip');
      chip.innerHTML = '<span class="em-tool-icon">' + icon + '</span>';
    });
  }

  /* Study cases: swipeable card-by-card carousel.
     Shows only the cases documented in the CV ("Selected Portfolio Projects":
     A Transaction Register Review, B Transaction Document Check/Verification,
     C Expense Claim Verification) instead of the full grid filling the page.
     The other case documents stay reachable via cases.html. */
  function initCaseCarousel() {
    var grid = document.querySelector('.projects-grid');
    if (!grid || grid.getAttribute('data-em-carousel')) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.project'));
    var featured = cards.filter(function (card) {
      var h = card.querySelector('h2');
      var t = h ? h.textContent.trim() : '';
      return 'ABC'.indexOf(t.charAt(0)) !== -1 && t.charAt(1) === ' ';
    });
    if (!featured.length) return;
    grid.setAttribute('data-em-carousel', '1');
    cards.forEach(function (card) {
      if (featured.indexOf(card) === -1) card.classList.add('em-case-hidden');
      else card.classList.add('em-case-featured');
    });

    var wrap = document.createElement('div');
    wrap.className = 'em-carousel';
    var viewport = document.createElement('div');
    viewport.className = 'em-carousel-viewport';
    var controls = document.createElement('div');
    controls.className = 'em-carousel-controls';
    controls.innerHTML =
      '<button type="button" class="em-carousel-btn" data-dir="-1" aria-label="Previous case">&larr;</button>' +
      '<div class="em-carousel-dots"></div>' +
      '<span class="em-carousel-count" aria-live="polite"></span>' +
      '<button type="button" class="em-carousel-btn" data-dir="1" aria-label="Next case">&rarr;</button>';
    var all = document.createElement('div');
    all.className = 'em-carousel-all';
    all.innerHTML = '<a class="em-btn em-btn-ghost" href="cases.html">View all 40 cases &rarr;</a>';

    var parent = grid.parentNode;
    parent.insertBefore(wrap, grid);
    wrap.appendChild(viewport);
    viewport.appendChild(grid);
    wrap.appendChild(controls);
    wrap.appendChild(all);

    var head = document.querySelector('.projects-container h1');
    if (head && !document.querySelector('.em-cases-lede')) {
      var lede = document.createElement('p');
      lede.className = 'em-cases-lede';
      lede.textContent = 'Featured study cases from the CV portfolio projects and their case documents — swipe through them, or open all 40 cases.';
      head.insertAdjacentElement('afterend', lede);
    }

    var dotsBox = controls.querySelector('.em-carousel-dots');
    var count = controls.querySelector('.em-carousel-count');
    var idx = 0;
    featured.forEach(function (_, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.className = 'em-carousel-dot';
      d.setAttribute('aria-label', 'Show case ' + (i + 1) + ' of ' + featured.length);
      d.addEventListener('click', function () { go(i); });
      dotsBox.appendChild(d);
    });

    function go(n) {
      idx = ((n % featured.length) + featured.length) % featured.length;
      grid.style.transform = 'translateX(-' + (idx * 100) + '%)';
      count.textContent = (idx + 1) + ' / ' + featured.length;
      Array.prototype.forEach.call(dotsBox.children, function (d, i) {
        d.classList.toggle('on', i === idx);
      });
      featured.forEach(function (card, i) {
        card.classList.toggle('em-active', i === idx);
        card.setAttribute('aria-hidden', i === idx ? 'false' : 'true');
        Array.prototype.forEach.call(card.querySelectorAll('a'), function (a) { a.tabIndex = i === idx ? 0 : -1; });
      });
    }

    controls.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-dir]') : null;
      if (b) go(idx + parseInt(b.getAttribute('data-dir'), 10));
    });

    /* swipe / drag left-right (vertical page scroll stays native via touch-action: pan-y) */
    var startX = null, dragged = false;
    viewport.addEventListener('pointerdown', function (e) { startX = e.clientX; dragged = false; });
    viewport.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 40) { dragged = true; go(idx + (dx < 0 ? 1 : -1)); }
      startX = null;
      setTimeout(function () { dragged = false; }, 50);
    });
    viewport.addEventListener('click', function (e) {
      if (dragged) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    go(0);
  }

  /* lightweight scroll reveal: one IntersectionObserver, opacity/transform only */
  var rvObserver = null;
  function initReveal() {
    var els = Array.prototype.slice.call(document.querySelectorAll(
      '.about-section, .skills-grid .skill, #history .items-container > h1, .projects-grid .project, .contact_wrapper, .em-block'
    ));
    var fresh = els.filter(function (el) { return !el.hasAttribute('data-em-rv'); });
    if (!fresh.length) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      fresh.forEach(function (el) { el.setAttribute('data-em-rv', '1'); el.classList.add('in'); });
      return;
    }
    document.documentElement.classList.add('em-rv');
    if (!rvObserver) {
      rvObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target;
          el.classList.add('in');
          rvObserver.unobserve(el);
          setTimeout(function () { el.style.transitionDelay = ''; }, 800);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });
    }
    fresh.forEach(function (el, i) {
      el.setAttribute('data-em-rv', '1');
      el.classList.add('em-reveal');
      el.style.transitionDelay = ((i % 4) * 70) + 'ms';
      rvObserver.observe(el);
    });
  }

  function mount() {
    fixLinkedIn();
    fixNavbar();
    initToolIcons();
    initCaseCarousel();
    initReveal();
    if (document.getElementById('em-extra')) return true;
    var footer = ROOT.querySelector('footer');
    if (!footer || !footer.parentNode) return false;
    footer.parentNode.insertBefore(build(), footer);
    loadLinkedInBadge(); /* badge box is in the document now: arm the swap watcher */
    initToolIcons();
    initCaseCarousel();
    initReveal();
    return true;
  }

  mount();
  if (document.readyState !== 'complete') window.addEventListener('load', mount);
  try {
    new MutationObserver(function () { mount(); }).observe(ROOT, { childList: true, subtree: true });
  } catch (e) { /* observer unsupported: static insert is enough */ }
})();
