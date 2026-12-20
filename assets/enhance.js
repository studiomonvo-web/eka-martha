/* Eka Martha — site enhancement layer
   Adds "Preferred markets" (region/niche switch), a LinkedIn card, and the Resume (Full-Time / Freelance)
   straight from the CV content, plus the real LinkedIn link. Injected before the site footer so it sits
   inside the existing layout without touching the React tree. */

(function () {
  'use strict';

  var LINKEDIN = 'https://www.linkedin.com/in/eka-martha-ayu-vitalocha-33b369279/';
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
      headline: 'Banking Operations Specialist · Remote-Ready (UK · US · EU · Worldwide)',
      summary: 'Banking operations professional with 10+ years at PT Bank Mandiri (Persero) Tbk — branch operations, transaction processing, international transfers (TT), foreign exchange, reconciliation, and quality control. Proven with high-volume priority-customer transactions, verifying international transfer documents, and matching cross-currency results against Treasury calculations. Former Teller Coordinator with operational control and junior-staff guidance. Works remote-first and async: SOP-driven and accurate under volume.',
      groups: [
        { title: 'Core Competencies', chips: ['Banking & Branch Operations', 'International Telegraphic Transfer (TT)', 'Foreign Exchange (FX)', 'Cross-Currency Processing', 'Treasury Calculation Verification', 'Transaction Posting & Processing', 'Cash Handling & Balancing', 'Transaction Reconciliation', 'Document Verification', 'Discrepancy Investigation', 'Daily Transaction Quality Control', 'Operational Risk & Procedure Compliance', 'Priority Customer Handling', 'Customer Acquisition', 'Teller Operations & Staff Guidance', 'Remote Collaboration & Async Reporting', 'Microsoft Excel (IF, COUNTIF, VLOOKUP, IFERROR, Pivot Tables)', 'Google Sheets', 'Microsoft Word & Outlook'] },
        { title: 'Professional Experience', items: [
          '<strong>Teller</strong> — PT Bank Mandiri (Persero) Tbk · June 2026 – Present: high-volume transactions for individual, business, key & priority customers in a Class 1 branch; independently process international TT and cross-currency (e.g., USD–JPY) transactions; 100+ transactions/day on busy days; backup for the FX dealing workflow.',
          '<strong>Teller Coordinator</strong> · June 2022 – May 2026: twice-daily QC on teller transactions; reviewed records, supporting documents, cash positions & reconciliation; investigated discrepancies and coordinated corrective follow-up; guided 6 junior tellers plus 5+ OJT trainees.',
          '<strong>Permanent Teller</strong> · January 2020 – May 2022: daily cash and non-cash transactions, cash balancing and reconciliation; foreign-currency and transfer-related services; acting Teller Coordinator when required.',
          '<strong>Contract Teller</strong> · December 2016 – December 2019: daily teller transactions, cash balancing and reconciliation; basic Telegraphic Transfer (TT) and foreign-currency buy/sell.',
          '<strong>Kriya Mandiri</strong> · June 2015 – November 2016: supported cash preparation and Cash-in-Transit (CIT) handover; applied operating procedures (SOPs) and began posting customer transactions.'
        ] },
        { title: 'Education', items: ['Bachelor of Management (S1 Management) — Universitas Hayam Wuruk Perbanas, Surabaya, Indonesia. Graduated 2015 · GPA 3.70/4.00 (Cum Laude).'] },
        { title: 'Achievement', items: ['1st Place — National Frontliner Championship (NFC) 2021, PT Bank Mandiri (Persero) Tbk.'] },
        { title: 'Additional Information', items: [
          '10+ years of banking operations experience.',
          'Available for remote roles across the UK, EU, US and worldwide — comfortable across time zones.',
          'Async-first communicator: clear written updates your team can forward.',
          'Experienced handling confidential financial and customer data under SOP and controls.'
        ] }
      ]
    },
    freelance: {
      tab: 'Freelance',
      pdf: 'assets/Eka%20Martha%20Ayu%20Vitalocha%20Freelance%20CV.pdf',
      headline: 'Data Entry & Reconciliation Specialist · Freelance / Remote (Worldwide)',
      summary: 'Banking operations professional with 10+ years at PT Bank Mandiri (Persero) Tbk. Experienced in transaction processing, data and document verification, reconciliation, cash balancing, and discrepancy investigation. Skilled in reviewing financial records, spotting inconsistencies, and keeping transaction documentation accurate. Familiar with Microsoft Excel formulas, data organization, and operational reporting. Available for freelance and contract work — one-off tasks or ongoing support — across the UK, EU, US and worldwide.',
      groups: [
        { title: 'Core Skills', chips: ['Data Entry & Transaction Processing', 'Data Verification & Validation', 'Financial Record Reconciliation', 'Document Review & Verification', 'Discrepancy Identification & Investigation', 'Cash Balancing', 'Transaction Monitoring', 'Data Cleaning & Organization', 'Administrative Support', 'Operational Reporting', 'Remote & Async Collaboration', 'Freelance / Contract Delivery', 'Microsoft Excel (IF, COUNTIF, VLOOKUP, IFERROR, Pivot Tables)', 'Google Sheets', 'Microsoft Word', 'Microsoft Outlook'] },
        { title: 'Professional Experience', items: [
          '<strong>PT Bank Mandiri (Persero) Tbk — Teller</strong> (June 2026 – Present): high-volume transactions; international TT processing with supporting-document verification; cross-currency transactions verified against Treasury calculations; 100+ transactions/day.',
          '<strong>Teller Coordinator</strong> (June 2022 – May 2026): twice-daily transaction QC; reviewed records, documents & reconciliation results; discrepancy investigation and corrective follow-up; guided 6 junior tellers plus 5+ OJT trainees.',
          '<strong>Permanent Teller</strong> (January 2020 – May 2022): daily transactions, cash balancing and reconciliation; foreign-currency and transfer-related services.',
          '<strong>Contract Teller</strong> (December 2016 – December 2019): daily teller transactions; cash balancing and reconciliation; basic TT and foreign-currency transactions.'
        ] },
        { title: 'Selected Portfolio Projects', items: [
          'Transaction Register Review — reviewed sample transaction records, separated matched records from items needing investigation, and documented findings.',
          'Document Verification — checked sample supporting documents for completeness and consistency; organized verification results for administrative review.',
          'Expense Verification — reviewed sample expense claims and categorized them as approved, rejected, or requiring additional information; summarized claim values and results.'
        ] },
        { title: 'Education', items: ['Bachelor of Management (S1 Management) — Universitas Hayam Wuruk Perbanas, Surabaya, Indonesia. Graduated 2015 · GPA 3.70/4.00 (Cum Laude).'] },
        { title: 'Achievement', items: ['1st Place — National Frontliner Championship (NFC) 2021, PT Bank Mandiri (Persero) Tbk.'] },
        { title: 'Additional Information', items: [
          '10+ years of banking operations experience.',
          'Available for freelance and contract work worldwide — hourly, milestone, or retainer.',
          'Flexible scheduling across UK, EU and US time zones.',
          'NDA-friendly; experienced with confidential financial documents.'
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

  var RESUME_TXT = 'assets/Eka%20Martha%20Ayu%20Vitalocha%20Resume.txt';

  function loadScript(src, onload) {
    var s = document.createElement('script');
    s.src = src;
    s.defer = true;
    if (onload) s.addEventListener('load', onload);
    document.head.appendChild(s);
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
          '<div class="em-linkedin-card">' +
            '<img class="em-avatar" src="assets/profile.jpg" alt="Eka Martha Ayu Vitalocha">' +
            '<div>' +
              '<p class="em-kicker">LinkedIn</p>' +
              '<h2 class="em-name">Eka Martha Ayu Vitalocha</h2>' +
              '<p class="em-headline">Banking Operations · Data &amp; Administrative Support · Open to remote work</p>' +
              '<p class="em-stat">PT Bank Mandiri (Persero) Tbk · Sidoarjo, Indonesia</p>' +
            '</div>' +
            '<span class="em-card-actions">' +
              '<a class="em-btn" href="' + LINKEDIN + '" target="_blank" rel="noreferrer">View LinkedIn profile →</a>' +
              '<a class="em-btn em-btn-ghost" href="' + RESUME_TXT + '" download>Download Resume ⤓</a>' +
            '</span>' +
          '</div>' +
        '</div>' +

        '<div class="em-block">' +
          '<div class="lottie-strip" aria-hidden="true">' +
            '<div class="lottie-box" id="em-lottie" data-lottie="assets/lottie/ledger.json"></div>' +
            '<div><p class="em-kicker">Available now</p>' +
            '<p class="lottie-note">10+ years of banking operations · remote-ready · responds async.</p></div>' +
          '</div>' +
          '<p class="em-kicker">Resume</p>' +
          '<h2 class="em-title">Two versions, same experience</h2>' +
          '<p class="em-lede">Full-Time for permanent remote roles, Freelance for contract work. Read it below or download the PDF, or grab the plain-text Resume.</p>' +
          '<div class="em-tabs" id="em-tabs"></div>' +
          '<div class="em-cv" id="em-cv"></div>' +
          '<div class="em-downloads">' +
            '<a class="em-btn" href="' + CV.full.pdf + '" download>Download Full-Time CV (PDF)</a>' +
            '<a class="em-btn em-btn-ghost" href="' + CV.freelance.pdf + '" download>Download Freelance CV (PDF)</a>' +
            '<a class="em-btn em-btn-ghost" href="' + RESUME_TXT + '" download>Download Resume (TXT)</a>' +
          '</div>' +
        '</div>' +

      '</div>';
  }

  var region = 'worldwide';
  var cvKey = 'full';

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
    return sec;
  }

  function mount() {
    fixLinkedIn();
    fixNavbar();
    if (document.getElementById('em-extra')) return true;
    var footer = ROOT.querySelector('footer');
    if (!footer || !footer.parentNode) return false;
    footer.parentNode.insertBefore(build(), footer);
    var box = document.getElementById('em-lottie');
    if (box && !document.querySelector('script[src*="lottie.min.js"]')) {
      var started = false;
      var start = function () {
        if (started) return;
        started = true;
        loadScript('assets/lottie-init.js');
      };
      loadScript('assets/vendor/lottie.min.js', start);
    }
    return true;
  }

  mount();
  if (document.readyState !== 'complete') window.addEventListener('load', mount);
  try {
    new MutationObserver(function () { mount(); }).observe(ROOT, { childList: true, subtree: true });
  } catch (e) { /* observer unsupported: static insert is enough */ }
})();
