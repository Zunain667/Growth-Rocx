/**
 * GROWTH ROCX — Consolidated Application Script
 * Single source of truth for pricing/currency, accessible UI controls,
 * resilient inquiry form, optimized 2D spatial canvas, and compositor-only cursor.
 */
(() => {
  'use strict';

  /* ==========================================================================
     1. SINGLE SOURCE OF TRUTH: PRICING, CURRENCY, DEPOSIT & BOOKING CONFIG
     ========================================================================== */
  const GROWTH_ROCX_CONFIG = {
    brand: 'Growth Rocx',
    whatsappNumber: '917975379678',
    phoneDisplay: '+91 7975379678',
    email: 'growthrocx@gmail.com',
    // Configurable self-serve booking & deposit URLs (fall back to prefilled WhatsApp kickoff)
    bookingUrl: '',
    depositUrl: '',
    defaultCurrency: 'INR',
    packages: [
      {
        id: 'starter',
        name: 'Starter',
        label: 'Starter Plan',
        tierColor: 'currentColor',
        popular: false,
        prices: { INR: '₹7,999', USD: '$99' },
        altRef: { INR: '~$99 USD', USD: '₹7,999 INR' },
        deposit: { INR: '₹4,000', USD: '$50' },
        description: 'For local businesses getting a professional online presence.',
        features: [
          '<strong>Up to 4 pages</strong>',
          'Mobile-responsive design',
          'Contact & WhatsApp integration',
          'Basic SEO setup',
          '2 revision rounds'
        ],
        ctaLabel: 'Select Starter',
        ctaVariant: 'btn-secondary'
      },
      {
        id: 'business',
        name: 'Business',
        label: 'Business Plan',
        tierColor: 'var(--accent-blue-bright)',
        popular: true,
        prices: { INR: '₹14,999', USD: '$179' },
        altRef: { INR: '~$179 USD', USD: '₹14,999 INR' },
        deposit: { INR: '₹7,500', USD: '$90' },
        description: 'For established businesses that want a custom, lead-focused site.',
        features: [
          '<strong>Up to 7 pages</strong>',
          'Custom design & interactions',
          'Local SEO foundations',
          'Lead-generation-focused structure',
          '4 revision rounds'
        ],
        ctaLabel: 'Select Business',
        ctaVariant: 'btn-primary'
      },
      {
        id: 'custom',
        name: 'Custom',
        label: 'Custom Plan',
        tierColor: 'var(--accent-orange)',
        popular: false,
        prices: { INR: '₹19,999+', USD: '$249+' },
        altRef: { INR: '~$249+ USD', USD: '₹19,999+ INR' },
        deposit: { INR: '50% of agreed quote', USD: '50% of agreed quote' },
        description: 'Starting from — e-commerce, booking, larger or custom requirements.',
        features: [
          '<strong>Scope agreed with you</strong>',
          'E-commerce or booking functionality',
          'Larger websites',
          'Advanced features on request'
        ],
        ctaLabel: 'Request a Custom Quote',
        ctaVariant: 'btn-secondary'
      }
    ]
  };

  window.GROWTH_ROCX_CONFIG = GROWTH_ROCX_CONFIG;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeCurrency = GROWTH_ROCX_CONFIG.defaultCurrency;

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${GROWTH_ROCX_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function getPackageById(id) {
    return GROWTH_ROCX_CONFIG.packages.find((p) => p.id === id) || GROWTH_ROCX_CONFIG.packages[1];
  }

  function getPackageOptionText(pkg, currency) {
    const price = pkg.prices[currency];
    const prefix = pkg.popular ? '★ ' : '';
    return `${prefix}${pkg.label} (${price})`;
  }

  /* ==========================================================================
     2. PRICING RENDERER, CURRENCY SWITCHER & PACKAGE CTA PREFILL
     ========================================================================== */
  function syncPricingUI(currency) {
    activeCurrency = currency;
    const starter = GROWTH_ROCX_CONFIG.packages[0];

    // Update Hero starting price metric
    const heroPriceEl = document.getElementById('hero-starting-price');
    const heroPriceSubEl = document.getElementById('hero-starting-price-sub');
    if (heroPriceEl) heroPriceEl.textContent = starter.prices[currency];
    if (heroPriceSubEl) heroPriceSubEl.textContent = `(${starter.altRef[currency]})`;

    // Update pricing cards
    GROWTH_ROCX_CONFIG.packages.forEach((pkg) => {
      const card = document.querySelector(`[data-package-card="${pkg.id}"]`);
      if (!card) return;
      const priceEl = card.querySelector('.price-now');
      const altEl = card.querySelector('.price-alt');
      const depositEl = card.querySelector('.pricing-deposit-note');
      if (priceEl) priceEl.textContent = pkg.prices[currency];
      if (altEl) altEl.textContent = pkg.altRef[currency];
      if (depositEl) {
        depositEl.textContent =
          pkg.id === 'custom'
            ? `50% deposit on agreed scope`
            : `50% deposit to start (${pkg.deposit[currency]})`;
      }
    });

    // Update #input-budget options from canonical config while preserving selection
    const budgetSelect = document.getElementById('input-budget');
    if (budgetSelect) {
      const prevId =
        budgetSelect.options[budgetSelect.selectedIndex]?.dataset.pkgId || 'business';
      budgetSelect.innerHTML = '';
      GROWTH_ROCX_CONFIG.packages.forEach((pkg) => {
        const opt = document.createElement('option');
        opt.value = `${pkg.label} (${pkg.prices[currency]})`;
        opt.dataset.pkgId = pkg.id;
        opt.textContent = getPackageOptionText(pkg, currency);
        if (pkg.id === prevId) opt.selected = true;
        budgetSelect.appendChild(opt);
      });
    }

    // Update currency switcher button pressed state
    document.querySelectorAll('.currency-btn[data-currency]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.currency === currency));
    });
  }

  function initPricingAndCurrency() {
    syncPricingUI(activeCurrency);

    document.querySelectorAll('.currency-btn[data-currency]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.currency;
        if (next && (next === 'INR' || next === 'USD')) {
          syncPricingUI(next);
        }
      });
    });

    // Wire package CTA buttons to smoothly scroll to #contact & prefill #input-budget
    document.querySelectorAll('[data-select-package]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const pkgId = btn.getAttribute('data-select-package');
        const pkg = getPackageById(pkgId);
        const budgetSelect = document.getElementById('input-budget');
        const contactSection = document.getElementById('contact');
        const nameInput = document.getElementById('input-name');
        const statusEl = document.getElementById('form-status');

        if (budgetSelect) {
          const matchingOpt = Array.from(budgetSelect.options).find(
            (opt) => opt.dataset.pkgId === pkg.id
          );
          if (matchingOpt) matchingOpt.selected = true;
        }

        if (statusEl) {
          statusEl.hidden = false;
          statusEl.className = 'form-status-banner info';
          statusEl.textContent = `${pkg.label} (${pkg.prices[activeCurrency]}) selected — share your details below to lock your 2–3 day build sprint.`;
        }

        if (contactSection) {
          e.preventDefault();
          contactSection.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start'
          });
          if (nameInput) {
            setTimeout(() => nameInput.focus({ preventScroll: true }), prefersReducedMotion() ? 0 : 450);
          }
        }
      });
    });
  }

  /* ==========================================================================
     3. ACCESSIBLE, RESILIENT PROJECT INQUIRY FORM
     ========================================================================== */
  function initContactForm() {
    const form = document.getElementById('project-inquiry-form');
    const successState = document.getElementById('form-success-container');
    const submitBtn = document.getElementById('form-submit-btn');
    const resetBtn = document.getElementById('reset-form-btn');
    const statusEl = document.getElementById('form-status');
    const fallbackPanel = document.getElementById('form-fallback-panel');
    const fallbackWaBtn = document.getElementById('fallback-whatsapp-btn');
    const fallbackEmailBtn = document.getElementById('fallback-email-btn');
    const fallbackCopyBtn = document.getElementById('fallback-copy-btn');
    if (!form || !successState) return;

    const originalSubmitMarkup = submitBtn ? submitBtn.innerHTML : '';

    const fields = {
      name: {
        el: form.querySelector('#input-name'),
        err: form.querySelector('#err-name'),
        validate: (v) => (v.length >= 2 ? '' : 'Please enter your name.')
      },
      phone: {
        el: form.querySelector('#input-phone'),
        err: form.querySelector('#err-phone'),
        validate: (v) =>
          v.replace(/[^0-9]/g, '').length >= 7
            ? ''
            : 'Please enter a valid WhatsApp or phone number.'
      },
      email: {
        el: form.querySelector('#input-email'),
        err: form.querySelector('#err-email'),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
            ? ''
            : 'Please enter a valid email address.'
      },
      details: {
        el: form.querySelector('#input-details'),
        err: form.querySelector('#err-details'),
        validate: (v) =>
          v.length >= 10
            ? ''
            : 'Please share a brief overview of your project (at least 10 characters).'
      }
    };

    function setFieldError(key, msg) {
      const f = fields[key];
      if (!f || !f.el || !f.err) return;
      f.err.textContent = msg;
      f.el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }

    function clearAllErrors() {
      Object.keys(fields).forEach((k) => setFieldError(k, ''));
    }

    // Clear individual field error as user types
    Object.keys(fields).forEach((k) => {
      const f = fields[k];
      if (!f.el) return;
      f.el.addEventListener('input', () => {
        if (f.el.getAttribute('aria-invalid') === 'true') {
          setFieldError(k, f.validate(f.el.value.trim()));
        }
      });
    });

    function buildInquiryLinks(data) {
      const plainSummary = [
        `Client Name: ${data.name}`,
        `Business: ${data.business || 'N/A'}`,
        `Phone/WhatsApp: ${data.phone}`,
        `Email: ${data.email}`,
        `Business Type: ${data.businessType}`,
        `Selected Package: ${data.budget}`,
        '',
        'Project Details:',
        data.details
      ].join('\n');

      const waText =
        `Hi Growth Rocx, I'm interested in building a website for my business.\n\n` +
        `*Name:* ${data.name}\n` +
        `*Business:* ${data.business || 'N/A'}\n` +
        `*Type:* ${data.businessType}\n` +
        `*Package:* ${data.budget}\n` +
        `*Phone:* ${data.phone}\n` +
        `*Email:* ${data.email}\n` +
        `*Details:* ${data.details}`;

      const mailSubject = encodeURIComponent(
        `New Project Inquiry: ${data.name} (${data.business || 'Website Build'})`
      );
      const mailBody = encodeURIComponent(plainSummary);

      return {
        plainSummary,
        whatsappUrl: buildWhatsAppUrl(waText),
        mailtoUrl: `mailto:${GROWTH_ROCX_CONFIG.email}?subject=${mailSubject}&body=${mailBody}`
      };
    }

    let lastPlainSummary = '';

    if (fallbackCopyBtn) {
      fallbackCopyBtn.addEventListener('click', () => {
        if (!lastPlainSummary) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastPlainSummary).then(() => {
            fallbackCopyBtn.textContent = 'Brief Copied ✓';
            setTimeout(() => {
              fallbackCopyBtn.textContent = 'Copy Brief Text';
            }, 2500);
          }).catch(() => {});
        }
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearAllErrors();
      if (fallbackPanel) fallbackPanel.hidden = true;

      const businessInput = form.querySelector('#input-business');
      const businessTypeSelect = form.querySelector('#input-business-type');
      const budgetSelect = form.querySelector('#input-budget');

      const selectedOpt = budgetSelect?.options[budgetSelect.selectedIndex];
      const selectedPkg = getPackageById(selectedOpt?.dataset.pkgId || 'business');

      const data = {
        name: (fields.name.el?.value || '').trim(),
        business: (businessInput?.value || '').trim(),
        phone: (fields.phone.el?.value || '').trim(),
        email: (fields.email.el?.value || '').trim(),
        businessType: businessTypeSelect?.value || 'Other',
        budget: budgetSelect?.value || `${selectedPkg.label} (${selectedPkg.prices[activeCurrency]})`,
        details: (fields.details.el?.value || '').trim()
      };

      // Validate all required fields inline
      let firstInvalid = null;
      let errorCount = 0;
      Object.keys(fields).forEach((k) => {
        const msg = fields[k].validate(data[k]);
        if (msg) {
          setFieldError(k, msg);
          errorCount += 1;
          if (!firstInvalid) firstInvalid = fields[k].el;
        }
      });

      if (errorCount > 0) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.className = 'form-status-banner error';
          statusEl.textContent = `Please fix ${errorCount} highlighted ${errorCount === 1 ? 'field' : 'fields'} below before submitting.`;
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const hiddenSubject = document.getElementById('hidden_form_subject');
      if (hiddenSubject) {
        hiddenSubject.value = `New Project Inquiry: ${data.name} (${data.business || 'Growth Rocx Client'})`;
      }

      const links = buildInquiryLinks(data);
      lastPlainSummary = links.plainSummary;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
        submitBtn.innerHTML = '<span>SENDING BRIEF...</span>';
      }
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.className = 'form-status-banner info';
        statusEl.textContent = 'Sending your project brief to Growth Rocx...';
      }

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          form.hidden = true;
          successState.classList.add('active');

          const waBtn = document.getElementById('success-whatsapp-btn');
          const emailBtn = document.getElementById('success-email-btn');
          const depositSummary = document.getElementById('success-deposit-summary');
          const depositAction = document.getElementById('success-deposit-btn');

          if (waBtn) waBtn.href = links.whatsappUrl;
          if (emailBtn) emailBtn.href = links.mailtoUrl;

          if (depositSummary) {
            depositSummary.textContent =
              selectedPkg.id === 'custom'
                ? `Selected: ${selectedPkg.label} (${selectedPkg.prices[activeCurrency]}). Next step: confirm scope on WhatsApp or a 15-min call, then lock your build sprint with a 50% milestone deposit.`
                : `Selected: ${selectedPkg.label} (${selectedPkg.prices[activeCurrency]}). Ready to start immediately? Lock your 2–3 day build sprint with the 50% kickoff deposit (${selectedPkg.deposit[activeCurrency]}).`;
          }

          if (depositAction) {
            const depositMsg = `Hi Growth Rocx, I just submitted my brief for ${selectedPkg.label} (${selectedPkg.prices[activeCurrency]}). Please share the 50% kickoff deposit (${selectedPkg.deposit[activeCurrency]}) payment link to start my sprint.`;
            depositAction.href = GROWTH_ROCX_CONFIG.depositUrl || buildWhatsAppUrl(depositMsg);
          }

          const successHeading = successState.querySelector('h3');
          if (successHeading) successHeading.focus();
        })
        .catch(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.removeAttribute('aria-busy');
            submitBtn.innerHTML = originalSubmitMarkup;
          }
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.className = 'form-status-banner error';
            statusEl.textContent =
              'Direct form delivery is temporarily unavailable. Use the instant WhatsApp or email recovery buttons below — your brief is already prefilled.';
          }
          if (fallbackWaBtn) fallbackWaBtn.href = links.whatsappUrl;
          if (fallbackEmailBtn) fallbackEmailBtn.href = links.mailtoUrl;
          if (fallbackPanel) {
            fallbackPanel.hidden = false;
            fallbackPanel.focus();
          }
        });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        clearAllErrors();
        syncPricingUI(activeCurrency);
        form.hidden = false;
        successState.classList.remove('active');
        if (statusEl) {
          statusEl.hidden = true;
          statusEl.textContent = '';
        }
        if (fallbackPanel) fallbackPanel.hidden = true;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
          submitBtn.innerHTML = originalSubmitMarkup;
        }
        if (fields.name.el) fields.name.el.focus();
      });
    }
  }

  /* ==========================================================================
     4. ACCESSIBLE MOBILE NAVIGATION DRAWER
     ========================================================================== */
  function initMobileMenu() {
    const hamburger = document.querySelector('.nav-hamburger');
    const overlay = document.getElementById('mobile-menu');
    const closeBtn = overlay?.querySelector('.mobile-menu-close');
    if (!hamburger || !overlay) return;

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function openMenu() {
      overlay.hidden = false;
      overlay.inert = false;
      overlay.setAttribute('aria-hidden', 'false');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        overlay.classList.add('open');
        const target = closeBtn || overlay.querySelector(focusableSelector);
        if (target) target.focus();
      });
    }

    function closeMenu(restoreFocus = true) {
      if (!overlay.classList.contains('open') && overlay.hidden) return;
      overlay.classList.remove('open');
      overlay.inert = true;
      overlay.hidden = true;
      overlay.setAttribute('aria-hidden', 'true');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (restoreFocus) hamburger.focus();
    }

    hamburger.addEventListener('click', () => {
      const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
      if (isExpanded) closeMenu(true);
      else openMenu();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeMenu(true));
    }

    overlay.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = Array.from(overlay.querySelectorAll(focusableSelector));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ==========================================================================
     5. ACCESSIBLE FAQ DISCLOSURES
     ========================================================================== */
  function initFAQAccordion() {
    const faqItems = Array.from(document.querySelectorAll('.faq-item'));
    faqItems.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      const panelId = btn?.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : item.querySelector('.faq-answer');
      if (!btn || !panel) return;

      btn.addEventListener('click', () => {
        const willOpen = btn.getAttribute('aria-expanded') !== 'true';
        faqItems.forEach((other) => {
          const otherBtn = other.querySelector('.faq-question');
          const otherPanelId = otherBtn?.getAttribute('aria-controls');
          const otherPanel = otherPanelId
            ? document.getElementById(otherPanelId)
            : other.querySelector('.faq-answer');
          if (other !== item && otherBtn && otherPanel) {
            other.classList.remove('active');
            otherBtn.setAttribute('aria-expanded', 'false');
            otherPanel.hidden = true;
          }
        });
        item.classList.toggle('active', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
        panel.hidden = !willOpen;
      });
    });
  }

  /* ==========================================================================
     6. NATIVE <DIALOG> CONTROLLER (SITEMAP)
     ========================================================================== */
  function initDialogs() {
    const triggers = document.querySelectorAll('[data-dialog]');
    triggers.forEach((trigger) => {
      const dialogId = trigger.getAttribute('data-dialog');
      const dialog = dialogId ? document.getElementById(dialogId) : null;
      if (!dialog || typeof dialog.showModal !== 'function') return;

      let lastOpener = null;

      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        lastOpener = trigger;
        if (!dialog.open) dialog.showModal();
      });

      dialog.querySelectorAll('[data-dialog-close], a[href^="#"]').forEach((el) => {
        el.addEventListener('click', () => {
          if (dialog.open) dialog.close();
        });
      });

      // Close when clicking native dialog backdrop
      dialog.addEventListener('click', (e) => {
        const rect = dialog.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        if (!inside && dialog.open) dialog.close();
      });

      dialog.addEventListener('close', () => {
        if (lastOpener && document.contains(lastOpener)) {
          lastOpener.focus();
        }
      });
    });
  }

  /* ==========================================================================
     7. INTERACTIVE MOBILE PREVIEW WIDGET (#preview)
     ========================================================================== */
  function initInteractivePreview() {
    const root = document.getElementById('gp');
    if (!root) return;
    const q = (sel) => root.querySelector(sel);

    const rectSvg = (c, x, y, w, h, o) =>
      `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${o || 0}"/>`;
    const circleSvg = (c, x, y, z) =>
      `<circle class="${c}" cx="${x}" cy="${y}" r="${z}"/>`;
    const pathSvg = (c, d) => `<path class="${c}" d="${d}"/>`;

    const NICHES = {
      Interior: {
        n: 'Aura Interiors',
        f: 'Georgia, "Times New Roman", serif',
        h: 'Rooms that feel like you',
        d: 'Homes and offices, designed to the last detail.',
        c: 'Book a consultation',
        s: ['Living rooms', 'Modular kitchens', 'Office spaces'],
        g: ['Living', 'Kitchen', 'Bedroom', 'Study'],
        C: [
          ['#faf6f0', '#2b211c', '#a8572f', '#eee3d6', '#fff'],
          ['#f2f5f1', '#1f2a22', '#4f7a5c', '#dfe8de', '#fff'],
          ['#16151a', '#f4efe6', '#d4a95c', '#26242c', '#111']
        ],
        art:
          rectSvg('s', 0, 0, 264, 170) +
          rectSvg('k', 0, 130, 264, 40) +
          rectSvg('w', 22, 20, 66, 70, 33) +
          rectSvg('a', 52, 20, 5, 70) +
          rectSvg('i', 170, 28, 54, 40, 3) +
          rectSvg('a', 176, 34, 42, 28) +
          rectSvg('a', 56, 88, 150, 38, 14) +
          rectSvg('a', 44, 108, 174, 34, 12) +
          rectSvg('k', 56, 108, 150, 6) +
          rectSvg('w', 70, 94, 38, 24, 8) +
          rectSvg('i', 56, 142, 6, 12) +
          rectSvg('i', 200, 142, 6, 12) +
          rectSvg('i', 236, 70, 3, 76) +
          pathSvg('a', 'M222 72l8-22h16l8 22z') +
          circleSvg('i', 24, 118, 14) +
          circleSvg('i', 34, 104, 10) +
          rectSvg('a', 18, 128, 22, 24, 4)
      },
      Gym: {
        n: 'Iron House Gym',
        f: 'Impact, "Arial Narrow", var(--font-display)',
        h: 'STRONGER STARTS TODAY',
        d: 'Strength, cardio and coaching under one roof.',
        c: 'Start a trial',
        s: ['Strength training', 'Personal coaching', 'Cardio zone'],
        g: ['Weights', 'Cardio', 'Classes', 'Coaching'],
        C: [
          ['#0c0c0e', '#ffffff', '#d4ff3f', '#1c1c21', '#111'],
          ['#110b0b', '#ffffff', '#ef3b2d', '#241718', '#fff'],
          ['#f4f4f5', '#111113', '#ff6a13', '#e4e4e7', '#111']
        ],
        art:
          rectSvg('s', 0, 0, 264, 170) +
          pathSvg('a', 'M0 170L90 0h40L40 170zM150 170L240 0h14l-90 170z') +
          rectSvg('k', 0, 0, 264, 170) +
          rectSvg('i', 20, 82, 224, 8, 4) +
          rectSvg('a', 42, 48, 16, 76, 5) +
          rectSvg('a', 62, 58, 12, 56, 4) +
          rectSvg('a', 206, 48, 16, 76, 5) +
          rectSvg('a', 190, 58, 12, 56, 4) +
          rectSvg('k', 0, 142, 264, 28)
      },
      School: {
        n: 'Bright Path School',
        f: 'var(--font-display)',
        h: 'Where curious minds grow',
        d: 'A safe, happy campus for every child.',
        c: 'Enquire about admission',
        s: ['Primary classes', 'Science and computer labs', 'Sports and arts'],
        g: ['Campus', 'Classrooms', 'Labs', 'Playground'],
        C: [
          ['#ffffff', '#14264a', '#1d5fd1', '#e6efff', '#fff'],
          ['#fffaf0', '#3a2a10', '#f2a900', '#fdebc0', '#111'],
          ['#f5fbf8', '#0f3b2e', '#0f8a5f', '#d8f0e5', '#fff']
        ],
        art:
          rectSvg('s', 0, 0, 264, 170) +
          circleSvg('a', 228, 32, 16) +
          rectSvg('w', 52, 66, 160, 82) +
          pathSvg('a', 'M40 68L132 22l92 46z') +
          circleSvg('w', 132, 50, 10) +
          rectSvg('i', 131, 43, 2, 8) +
          rectSvg('a', 116, 108, 32, 40, 16) +
          [66, 92, 156, 182]
            .map((x) => rectSvg('a', x, 80, 18, 18, 2) + rectSvg('a', x, 112, 18, 18, 2))
            .join('') +
          rectSvg('k', 0, 148, 264, 22) +
          circleSvg('a', 26, 122, 18) +
          rectSvg('i', 24, 136, 4, 16) +
          circleSvg('a', 240, 124, 16) +
          rectSvg('i', 238, 136, 4, 16)
      },
      Architect: {
        n: 'Arc Studio',
        f: 'var(--font-display)',
        h: 'Buildings with a clear idea',
        d: 'Design, drawings and site supervision.',
        c: 'Discuss your plot',
        s: ['Home design', 'Commercial buildings', '3D views and plans'],
        g: ['Villas', 'Offices', 'Facades', 'Plans'],
        C: [
          ['#f4f3ef', '#17181a', '#17181a', '#e2e0d8', '#fff'],
          ['#0f1b26', '#eef4f8', '#6fc3df', '#1b2c3b', '#0f1b26'],
          ['#fbf7f4', '#2a1d17', '#b4532a', '#eee0d6', '#fff']
        ],
        art:
          rectSvg('s', 0, 0, 264, 170) +
          circleSvg('w', 214, 34, 14) +
          rectSvg('w', 54, 82, 156, 62) +
          rectSvg('i', 30, 62, 150, 26) +
          rectSvg('a', 44, 88, 62, 56) +
          rectSvg('k', 114, 94, 88, 44) +
          rectSvg('w', 142, 94, 3, 44) +
          rectSvg('w', 172, 94, 3, 44) +
          rectSvg('a', 146, 36, 82, 28) +
          rectSvg('w', 156, 44, 62, 12) +
          rectSvg('i', 0, 144, 264, 5) +
          rectSvg('a', 60, 154, 150, 10, 4)
      },
      Furniture: {
        n: 'Royal Furniture',
        f: 'Georgia, "Times New Roman", serif',
        h: 'Comfort, made to last',
        d: 'Sofas, beds and dining sets for your home.',
        c: 'Visit the showroom',
        s: ['Sofas and chairs', 'Beds and wardrobes', 'Dining sets'],
        g: ['Sofas', 'Beds', 'Dining', 'Decor'],
        C: [
          ['#f7efe2', '#35220f', '#8a4f1d', '#e9d9bf', '#fff'],
          ['#f3f4f8', '#1b1f3b', '#35408f', '#dde0ee', '#fff'],
          ['#1d120f', '#f8ece4', '#e08a5b', '#32211c', '#1d120f']
        ],
        art:
          rectSvg('s', 0, 0, 264, 170) +
          rectSvg('k', 0, 128, 264, 42) +
          rectSvg('i', 131, 0, 2, 30) +
          pathSvg('a', 'M108 52q24-44 48 0z') +
          rectSvg('a', 72, 62, 92, 66, 26) +
          rectSvg('a', 58, 96, 30, 44, 14) +
          rectSvg('a', 148, 96, 30, 44, 14) +
          rectSvg('a', 76, 112, 84, 28, 6) +
          rectSvg('k', 76, 112, 84, 5) +
          rectSvg('i', 68, 140, 6, 14) +
          rectSvg('i', 162, 140, 6, 14) +
          rectSvg('i', 196, 112, 50, 6, 3) +
          rectSvg('i', 218, 118, 6, 36) +
          pathSvg('w', 'M214 112q-12-24 6-30v-10h6v10q18 6 6 30z')
      }
    };

    const DETAILS = {
      'Living rooms': 'Layout, lighting, seating and storage.',
      'Modular kitchens': 'Smart cabinets and easy-clean finishes.',
      'Office spaces': 'Calm, practical places to work.',
      'Strength training': 'Free weights and guided programmes.',
      'Personal coaching': 'A plan built around your goal.',
      'Cardio zone': 'Treadmills, bikes and group sessions.',
      'Primary classes': 'Small steps, strong basics.',
      'Science and computer labs': 'Learning by doing.',
      'Sports and arts': 'Time to play, create and perform.',
      'Home design': 'Plans that suit your plot and family.',
      'Commercial buildings': 'Shops, offices and showrooms.',
      '3D views and plans': 'See it before you build it.',
      'Sofas and chairs': 'Choose your fabric and size.',
      'Beds and wardrobes': 'Sturdy designs with more storage.',
      'Dining sets': 'Tables for four, six or more.'
    };

    let currentNiche = 'Interior';
    let currentColor = 0;
    const body = q('.body');
    const nm = q('.nm');

    const svgWrap = (art, viewBox) =>
      `<svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art}</svg>`;

    function renderButtons(sel, list, configure, onClick) {
      const wrap = q(sel);
      if (!wrap) return;
      wrap.innerHTML = '';
      list.forEach((item, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        configure(b, item, i);
        b.addEventListener('click', () => onClick(item, i));
        wrap.appendChild(b);
      });
    }

    function updateName() {
      const val = (nm?.value || '').trim() || NICHES[currentNiche].n;
      root.querySelectorAll('.n').forEach((el) => {
        el.textContent = val;
      });
      const lg = q('.lg');
      if (lg) lg.textContent = val.charAt(0).toUpperCase();
      const url = q('.url');
      if (url) url.textContent = `🔒 ${(val.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourbusiness')}.in`;
      const cta = q('.gp-go');
      if (cta) {
        cta.href = buildWhatsAppUrl(
          `Hi, I tried the website preview. Business: ${val} (${currentNiche}). I want a website like this.`
        );
      }
    }

    function paintTheme() {
      const t = NICHES[currentNiche];
      const palette = t.C[currentColor];
      const sc = q('.sc');
      if (!sc) return;
      ['bg', 'ink', 'a', 'soft', 'on'].forEach((token, idx) => {
        sc.style.setProperty(`--${token}`, palette[idx]);
      });
      sc.style.setProperty('--ff', t.f);
      renderButtons(
        '.cs',
        t.C,
        (b, pal, i) => {
          b.className = 'gp-c';
          b.style.background = `linear-gradient(135deg,${pal[0]} 50%,${pal[2]} 50%)`;
          b.setAttribute('aria-label', `Theme ${i + 1}`);
          b.setAttribute('aria-pressed', String(i === currentColor));
        },
        (_, i) => {
          currentColor = i;
          paintTheme();
        }
      );
    }

    function renderPreview() {
      const t = NICHES[currentNiche];
      const crops = ['20 40 130 100', '110 20 130 100', '40 60 160 110', '130 60 130 100'];
      if (body) {
        body.innerHTML =
          `<div class="art">${svgWrap(t.art, '0 0 264 170')}</div>` +
          `<div class="pad"><div class="h1">${t.h}</div><div>${t.d}</div><button type="button" class="btn2" data-go="ct">${t.c}</button></div>` +
          `<div class="pad" data-s="sv"><div class="h2">What we offer</div>${t.s
            .map(
              (x, i) =>
                `<details class="sv"${i ? '' : ' open'}><summary>${x}</summary><div>${DETAILS[x]}</div></details>`
            )
            .join('')}</div>` +
          `<div class="pad" data-s="gl"><div class="h2">Gallery</div><div class="gal">${t.g
            .map((x, i) => `<figure>${svgWrap(t.art, crops[i])}<figcaption>${x}</figcaption></figure>`)
            .join('')}</div></div>` +
          `<div class="pad" data-s="ct"><div class="h2">Get in touch</div><input class="en" aria-label="Your name" placeholder="Your name"><input class="ep" aria-label="Phone number" inputmode="tel" placeholder="Phone number"><button type="button" class="btn2 send">Send enquiry</button><p style="margin-top:8px;font-size:11px">Goes to Growth Rocx so we can contact you.</p></div>` +
          `<div class="pad" style="background:var(--soft);text-align:center">© 2026 <span class="n"></span></div>`;
        body.scrollTop = 0;
      }
      currentColor = 0;
      paintTheme();
      updateName();
      renderButtons(
        '.ns',
        Object.keys(NICHES),
        (b, key) => {
          b.className = 'gp-n';
          b.textContent = key;
          b.setAttribute('aria-pressed', String(key === currentNiche));
        },
        (key) => {
          currentNiche = key;
          renderPreview();
        }
      );
    }

    root.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.classList.contains('mb')) {
        q('.mn')?.classList.toggle('on');
        return;
      }
      if (btn.classList.contains('send')) {
        const nameVal = (q('.en')?.value || '').trim();
        const phoneVal = (q('.ep')?.value || '').trim();
        if (!nameVal || phoneVal.replace(/[^0-9]/g, '').length < 10) {
          btn.textContent = 'Add your name and 10-digit number';
          return;
        }
        btn.disabled = true;
        btn.textContent = 'Sending...';
        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            'form-name': 'preview-enquiry',
            name: nameVal,
            phone: phoneVal,
            business: (nm?.value || '').trim() || 'Not given',
            'business-type': currentNiche
          }).toString()
        })
          .then((r) => {
            if (!r.ok) throw new Error(String(r.status));
            btn.textContent = 'Sent. We will contact you.';
          })
          .catch(() => {
            btn.disabled = false;
            btn.textContent = 'Not sent — tap WhatsApp below';
          });
        return;
      }
      const target = btn.dataset.go;
      if (target && body) {
        q('.mn')?.classList.remove('on');
        const el = target === 'top' ? null : body.querySelector(`[data-s="${target}"]`);
        body.scrollTo({
          top: el ? el.offsetTop : 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      }
    });

    if (nm) nm.addEventListener('input', updateName);
    renderPreview();
  }

  /* ==========================================================================
     8. OPTIMIZED 2D SPATIAL CANVAS ENGINE
     ========================================================================== */
  class SpatialSceneEngine {
    constructor() {
      this.canvas = document.getElementById('webgl-canvas');
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d', { alpha: true });
      if (!this.ctx) return;

      this.isMobile = window.innerWidth <= 768;
      this.reducedMotion = prefersReducedMotion();
      this.dpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1 : 1.5);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.isHeroVisible = true;
      this._raf = null;
      this._last = 0;

      this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
      this.camera = { x: 0, y: 0, z: 850, rotX: 0, rotY: 0, fov: 750 };
      this.lightSource = this.normalizeVector({ x: 0.6, y: -0.7, z: 0.8 });
      this.time = 0;

      this.particles = [];
      this.crystals = [];
      this.rings = [];
      this.gridNodes = [];

      this.init();
    }

    init() {
      this.resize();
      let resizeTimer = null;
      window.addEventListener(
        'resize',
        () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => this.resize(), 180);
        },
        { passive: true }
      );

      if (!this.isMobile && !this.reducedMotion) {
        window.addEventListener(
          'mousemove',
          (e) => {
            this.mouse.targetX = (e.clientX / this.width) * 2 - 1;
            this.mouse.targetY = -(e.clientY / this.height) * 2 + 1;
          },
          { passive: true }
        );
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.pause();
        else this.resume();
      });

      // Pause canvas loop when hero is scrolled out of view to save CPU/battery
      const heroEl = document.getElementById('hero');
      if (heroEl && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            this.isHeroVisible = entries[0].isIntersecting;
            if (this.isHeroVisible) this.resume();
            else this.pause();
          },
          { threshold: 0.01 }
        );
        io.observe(heroEl);
      }

      this.buildParticles();
      this.buildCrystals();
      this.buildSpatialRings();
      this.buildCyberGrid();

      // Render first static frame immediately; only animate if allowed
      this.render();
      if (!this.reducedMotion && !document.hidden) {
        this.resume();
      }
    }

    pause() {
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
    }

    resume() {
      if (this._raf || this.reducedMotion || document.hidden || !this.isHeroVisible) return;
      this._last = 0;
      this._raf = requestAnimationFrame((ts) => this.animate(ts));
    }

    normalizeVector(v) {
      const len = Math.hypot(v.x, v.y, v.z) || 1;
      v.x /= len;
      v.y /= len;
      v.z /= len;
      return v;
    }

    resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (this._w === w && this.canvas.width && Math.abs(h - this._h) < 140) return;
      this._w = w;
      this._h = h;
      this.width = w;
      this.height = h;
      const wasMobile = this.isMobile;
      this.isMobile = w <= 768;
      this.dpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1 : 1.5);
      this.canvas.width = Math.floor(w * this.dpr);
      this.canvas.height = Math.floor(h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (this.particles.length && wasMobile !== this.isMobile) this.buildParticles();
      this.render();
    }

    buildParticles() {
      const count = this.isMobile ? 42 : 105;
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: (Math.random() - 0.5) * 2400,
          y: (Math.random() - 0.5) * 2000,
          z: (Math.random() - 0.5) * 2400,
          vz: Math.random() * 0.5 + 0.2,
          size: Math.random() * 2 + 0.8,
          colorType:
            Math.random() > 0.65
              ? 'blue'
              : Math.random() > 0.85
                ? 'orange'
                : 'white',
          alpha: Math.random() * 0.65 + 0.2,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    buildCrystals() {
      this.crystals = [
        {
          x: 460,
          y: -110,
          z: -60,
          scale: 90,
          rotX: 0.3,
          rotY: 0.6,
          rotZ: 0.1,
          speedX: 0.003,
          speedY: 0.005,
          speedZ: 0.0015,
          vertices: this.getIcosahedronVertices(),
          faces: this.getIcosahedronFaces(),
          colorRGB: [37, 99, 255]
        },
        {
          x: -480,
          y: 230,
          z: -200,
          scale: 105,
          rotX: -0.2,
          rotY: -0.4,
          rotZ: 0.3,
          speedX: 0.004,
          speedY: -0.0045,
          speedZ: -0.002,
          vertices: this.getOctahedronVertices(),
          faces: this.getOctahedronFaces(),
          colorRGB: [255, 106, 33]
        }
      ];
    }

    // Fixed icosahedron vertex normalization (previously [v[0]/len, v[0]/len, v[0]/len])
    getIcosahedronVertices() {
      const phi = (1.0 + Math.sqrt(5.0)) / 2.0;
      const raw = [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
      ];
      return raw.map((v) => {
        const len = Math.hypot(v[0], v[1], v[2]) || 1;
        return [v[0] / len, v[1] / len, v[2] / len];
      });
    }

    getIcosahedronFaces() {
      return [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
      ];
    }

    getOctahedronVertices() {
      return [
        [1, 0, 0], [-1, 0, 0],
        [0, 1, 0], [0, -1, 0],
        [0, 0, 1], [0, 0, -1]
      ];
    }

    getOctahedronFaces() {
      return [
        [0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2],
        [1, 2, 5], [1, 5, 3], [1, 3, 4], [1, 4, 2]
      ];
    }

    buildSpatialRings() {
      this.rings = [
        { radius: 420, rotX: 1.15, rotY: 0.35, rotZ: 0, speed: 0.002, color: 'rgba(37, 99, 255, 0.14)' },
        { radius: 560, rotX: 0.85, rotY: -0.45, rotZ: 0.3, speed: -0.0015, color: 'rgba(255, 106, 33, 0.1)' }
      ];
    }

    buildCyberGrid() {
      const rows = 8;
      const cols = 10;
      const spacing = 220;
      this.gridRows = rows;
      this.gridCols = cols;
      this.gridNodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          this.gridNodes.push({
            x: (c - cols / 2) * spacing,
            y: 620,
            z: (r - rows / 2) * spacing,
            origY: 620
          });
        }
      }
    }

    project(x, y, z) {
      const relZ = z + this.camera.z;
      if (relZ <= 20) return null;
      const scale = this.camera.fov / relZ;
      return {
        x: (x + this.camera.x) * scale + this.width / 2,
        y: (y + this.camera.y) * scale + this.height / 2,
        scale
      };
    }

    rotate3D(x, y, z, rx, ry, rz) {
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const y1 = y * cx - z * sx;
      const z1 = y * sx + z * cx;
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const x2 = x * cy + z1 * sy;
      const z2 = -x * sy + z1 * cy;
      const cz = Math.cos(rz), sz = Math.sin(rz);
      return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2];
    }

    animate(now) {
      this._raf = null;
      if (document.hidden || this.reducedMotion || !this.isHeroVisible) return;

      // Throttle to ~30fps on mobile, ~60fps on desktop
      const minDelta = this.isMobile ? 32 : 16;
      if (this._last && now - this._last < minDelta) {
        this._raf = requestAnimationFrame((ts) => this.animate(ts));
        return;
      }

      const dt = this._last ? Math.min(0.05, (now - this._last) / 1000) : 0.016;
      this._last = now;
      this.time += dt;

      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.06;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.06;
      this.camera.rotY += (this.mouse.x * 0.14 - this.camera.rotY) * 0.06;
      this.camera.rotX += (-this.mouse.y * 0.1 - this.camera.rotX) * 0.06;

      this.render();
      this._raf = requestAnimationFrame((ts) => this.animate(ts));
    }

    render() {
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.renderCyberGrid();
      this.renderSpatialRings();
      this.renderCrystals();
      this.renderParticles();
    }

    renderCyberGrid() {
      const cols = this.gridCols;
      const rows = this.gridRows;
      const projected = this.gridNodes.map((node) => {
        const dist = Math.hypot(node.x, node.z);
        const y = node.origY + Math.sin(dist * 0.005 - this.time * 1.5) * 18;
        const rot = this.rotate3D(node.x, y, node.z, this.camera.rotX, this.camera.rotY, 0);
        return this.project(rot[0], rot[1], rot[2]);
      });

      this.ctx.strokeStyle = 'rgba(37, 99, 255, 0.07)';
      this.ctx.lineWidth = 1;

      for (let r = 0; r < rows; r++) {
        this.ctx.beginPath();
        let started = false;
        for (let c = 0; c < cols; c++) {
          const p = projected[r * cols + c];
          if (p) {
            if (!started) { this.ctx.moveTo(p.x, p.y); started = true; }
            else this.ctx.lineTo(p.x, p.y);
          }
        }
        if (started) this.ctx.stroke();
      }
    }

    renderSpatialRings() {
      this.rings.forEach((ring) => {
        if (!this.reducedMotion) ring.rotZ += ring.speed;
        const segments = 32;
        const pts = [];
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          const lRot = this.rotate3D(
            Math.cos(theta) * ring.radius,
            Math.sin(theta) * ring.radius,
            0,
            ring.rotX,
            ring.rotY,
            ring.rotZ
          );
          const camRot = this.rotate3D(lRot[0], lRot[1], lRot[2] - 300, this.camera.rotX, this.camera.rotY, 0);
          const proj = this.project(camRot[0], camRot[1], camRot[2]);
          if (proj) pts.push(proj);
        }
        if (pts.length > 2) {
          this.ctx.beginPath();
          this.ctx.moveTo(pts[0].x, pts[0].y);
          for (let j = 1; j < pts.length; j++) this.ctx.lineTo(pts[j].x, pts[j].y);
          this.ctx.strokeStyle = ring.color;
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      });
    }

    renderCrystals() {
      this.crystals.forEach((crystal) => {
        if (!this.reducedMotion) {
          crystal.rotX += crystal.speedX;
          crystal.rotY += crystal.speedY;
          crystal.rotZ += crystal.speedZ;
        }
        const transformed = crystal.vertices.map((v) => {
          const lRot = this.rotate3D(
            v[0] * crystal.scale,
            v[1] * crystal.scale,
            v[2] * crystal.scale,
            crystal.rotX,
            crystal.rotY,
            crystal.rotZ
          );
          const camRot = this.rotate3D(
            lRot[0] + crystal.x,
            lRot[1] + crystal.y,
            lRot[2] + crystal.z,
            this.camera.rotX,
            this.camera.rotY,
            0
          );
          return { world: camRot, proj: this.project(camRot[0], camRot[1], camRot[2]) };
        });

        const [r, g, b] = crystal.colorRGB;
        crystal.faces.forEach((face) => {
          const v0 = transformed[face[0]];
          const v1 = transformed[face[1]];
          const v2 = transformed[face[2]];
          if (!v0.proj || !v1.proj || !v2.proj) return;

          const cross2D =
            (v1.proj.x - v0.proj.x) * (v2.proj.y - v0.proj.y) -
            (v1.proj.y - v0.proj.y) * (v2.proj.x - v0.proj.x);
          if (cross2D <= 0) return;

          const ax = v1.world[0] - v0.world[0];
          const ay = v1.world[1] - v0.world[1];
          const az = v1.world[2] - v0.world[2];
          const bx = v2.world[0] - v0.world[0];
          const by = v2.world[1] - v0.world[1];
          const bz = v2.world[2] - v0.world[2];

          let nx = ay * bz - az * by;
          let ny = az * bx - ax * bz;
          let nz = ax * by - ay * bx;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          nx /= nLen;
          ny /= nLen;
          nz /= nLen;

          const dot = Math.max(
            0.12,
            nx * this.lightSource.x + ny * this.lightSource.y + nz * this.lightSource.z
          );

          this.ctx.beginPath();
          this.ctx.moveTo(v0.proj.x, v0.proj.y);
          this.ctx.lineTo(v1.proj.x, v1.proj.y);
          this.ctx.lineTo(v2.proj.x, v2.proj.y);
          this.ctx.closePath();

          this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.04 + dot * 0.1).toFixed(3)})`;
          this.ctx.fill();
          this.ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(0.22 + dot * 0.42).toFixed(2)})`;
          this.ctx.lineWidth = Math.max(0.8, 1.2 * v0.proj.scale);
          this.ctx.stroke();
        });
      });
    }

    renderParticles() {
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (!this.reducedMotion) {
          p.z -= p.vz * 1.8;
          if (p.z < -1100) p.z = 1200;
        }
        const rot = this.rotate3D(p.x, p.y, p.z, this.camera.rotX, this.camera.rotY, 0);
        const proj = this.project(rot[0], rot[1], rot[2]);
        if (!proj) continue;

        const alpha = p.alpha * Math.min(1, proj.scale * 1.3);
        const size = Math.max(0.7, p.size * proj.scale * 1.4);
        this.ctx.beginPath();
        this.ctx.arc(proj.x, proj.y, size, 0, Math.PI * 2);
        this.ctx.fillStyle =
          p.colorType === 'blue'
            ? `rgba(37, 99, 255, ${(alpha * 0.9).toFixed(2)})`
            : p.colorType === 'orange'
              ? `rgba(255, 106, 33, ${(alpha * 0.85).toFixed(2)})`
              : `rgba(245, 245, 240, ${(alpha * 0.55).toFixed(2)})`;
        this.ctx.fill();
      }
    }
  }

  /* ==========================================================================
     9. COMPOSITOR-ONLY CUSTOM CURSOR & CONSOLIDATED MAGNETIC HOVER
     ========================================================================== */
  function initCursorAndMagneticHover() {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');

    if (cursor && follower) {
      let mouseX = 0;
      let mouseY = 0;
      let followerX = 0;
      let followerY = 0;
      let rafId = null;
      let visible = false;

      function stepFollower() {
        followerX += (mouseX - followerX) * 0.18;
        followerY += (mouseY - followerY) * 0.18;
        follower.style.transform = `translate3d(${followerX.toFixed(1)}px, ${followerY.toFixed(1)}px, 0)`;

        if (Math.abs(mouseX - followerX) > 0.2 || Math.abs(mouseY - followerY) > 0.2) {
          rafId = requestAnimationFrame(stepFollower);
        } else {
          follower.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
          rafId = null;
        }
      }

      window.addEventListener(
        'mousemove',
        (e) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          if (!visible) {
            visible = true;
            followerX = mouseX;
            followerY = mouseY;
            cursor.classList.add('active');
            follower.classList.add('active');
          }
          cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
          if (!rafId) rafId = requestAnimationFrame(stepFollower);
        },
        { passive: true }
      );

      document.addEventListener('pointerover', (e) => {
        const t = e.target;
        if (!t || !t.closest) return;
        if (t.closest('.portfolio-visual')) {
          follower.classList.add('hover-view');
          follower.classList.remove('hover-interactive');
        } else if (t.closest('a, button, input, select, textarea, .faq-question')) {
          follower.classList.add('hover-interactive');
          follower.classList.remove('hover-view');
        } else {
          follower.classList.remove('hover-interactive', 'hover-view');
        }
      });
    }

    // Single consolidated magnetic hover handler
    document.querySelectorAll('.btn-primary, .btn-whatsapp, .brand-icon').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ==========================================================================
     10. RAF-BATCHED SCROLL ORCHESTRATOR & INTERSECTION OBSERVERS
     ========================================================================== */
  function initScrollOrchestrator() {
    const rm = prefersReducedMotion();
    const docEl = document.documentElement;
    const nav = document.querySelector('.glass-nav');

    // Scroll progress bar (hidden under reduced motion)
    let progressBar = null;
    if (!rm) {
      progressBar = document.createElement('div');
      progressBar.className = 'gr-progress';
      progressBar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(progressBar);
    }

    // Single rAF-batched scroll listener (reads separated from writes)
    let ticking = false;
    function updateOnScroll() {
      ticking = false;
      const sy = window.scrollY || 0;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, sy / maxScroll)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (nav) {
        nav.classList.toggle('scrolled', sy > 60);
      }
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );
    updateOnScroll();

    // Active section nav highlighting via IntersectionObserver (no layout thrashing)
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    if (sections.length && 'IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }

    // Reveal observer ONLY for elements that actually use .in-view, calling unobserve()
    const statementTitle = document.querySelector('.statement-title');
    if (statementTitle) {
      if (rm || !('IntersectionObserver' in window)) {
        statementTitle.classList.add('in-view');
      } else {
        docEl.classList.add('js-anim');
        const revealObserver = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2 }
        );
        revealObserver.observe(statementTitle);
      }
    }
  }

  /* ==========================================================================
     BOOTSTRAP
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initPricingAndCurrency();
    initContactForm();
    initMobileMenu();
    initFAQAccordion();
    initDialogs();
    initInteractivePreview();
    initScrollOrchestrator();
    initCursorAndMagneticHover();
    if (document.getElementById('webgl-canvas')) {
      window.growthRocks3DEngine = new SpatialSceneEngine();
    }
  });
})();
