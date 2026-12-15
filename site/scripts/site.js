(function () {
  // 1. Mobile navigation toggle
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Bilingual EN / HI switcher (supports block-based pages + homepage data-i18n)
  const HOME_I18N = {
    en: {
      heroBadge: 'Live on PhonePe Indus Appstore · Signed APK v1.0.3 · 100% Offline',
      heroTitle: 'Precision <span class="accent-word">Naksha &amp; Plot Area</span> Measurement in Your Pocket.',
      heroLead:
        'Built for Amins, surveyors, landowners, and civil engineers. Inspect high-DPI village Naksha PDFs, crop &amp; flatten crooked map photos, set 16&quot;/32&quot;/64&quot; = 1 Mile or paper-ruler scales, trace boundaries with a Magnifying Loupe, split via Batwara, and export Najari Naksha PDFs — 100% offline.',
      ctaIndus: 'Download on Indus Appstore',
      ctaApk: 'Signed APK (GitHub)',
      ctaReleases: 'Releases &amp; Checksums',
      calcEyebrow: 'Live 64-Bit Converter',
      calcTitle: 'Interactive Bihar Lagga &amp; Land Area Calculator',
      calcSub: 'Uses the exact offline math built into BhuMetric (1 Haath = 1.5 ft, 1 Dhur = Lagga², 20 Dhur = 1 Katha, 20 Katha = 1 Bigha).',
      compareEyebrow: 'Why Surveyors Switch',
      compareTitle: 'Common Field Frustrations vs. BhuMetric Precision',
      personaEyebrow: 'Built For The Field',
      personaTitle: 'Who Uses BhuMetric Every Day?',
      guidesEyebrow: 'Step-by-Step Tutorials',
      guidesTitle: 'Surveying, Lagga &amp; Batwara Field Guides',
      faqEyebrow: 'Common Questions',
      faqTitle: 'Offline Privacy, Scale Calibration &amp; Backup FAQ',
    },
    hi: {
      heroBadge: 'PhonePe Indus Appstore व GitHub APK v1.0.3 पर उपलब्ध · 100% ऑफलाइन',
      heroTitle: 'मोबाइल से <span class="accent-word">भू-नक्शा व प्लॉट मापन</span> — बिना इंटरनेट, सटीक और आसान।',
      heroLead:
        'अमीन, सर्वेयर, किसान और जमीन मालिकों के लिए विशेष ऐप। सरकारी भू-नक्शा PDF या कागज़ की टेढ़ी फोटो को Crop व सीधा करके नापें, 16&quot;/32&quot;/64&quot; = 1 मील या कागज़ स्केल सेट करें, मैग्निफायर लूप से कोने लॉक करें, सड़क फ्रंटेज से बँटवारा करें और नजरी नक्शा PDF बनाएं — 100% ऑफलाइन।',
      ctaIndus: 'Indus Appstore से डाउनलोड करें',
      ctaApk: 'Signed APK (GitHub)',
      ctaReleases: 'रिलीज़ व SHA-256 देखें',
      calcEyebrow: 'लाइव 64-बिट कैलकुलेटर',
      calcTitle: 'बिहार लग्गी, बीघा, कट्ठा, धुर और डिसमिल कैलकुलेटर',
      calcSub: 'BhuMetric ऐप की सटीक गणना (1 हाथ = 1.5 फीट, 1 धुर = लग्गी², 20 धुर = 1 कट्ठा, 20 कट्ठा = 1 बीघा)।',
      compareEyebrow: 'BhuMetric क्यों बेहतर है',
      compareTitle: 'सामान्य मैप ऐप्स की समस्याएं बनाम BhuMetric की सटीकता',
      personaEyebrow: 'फील्ड के लिए निर्मित',
      personaTitle: 'BhuMetric किन लोगों के लिए बनाया गया है?',
      guidesEyebrow: 'चरण-दर-चरण गाइड',
      guidesTitle: 'लग्गी, पैमाना, बँटवारा और नजरी नक्शा गाइड्स',
      faqEyebrow: 'सामान्य प्रश्न',
      faqTitle: 'ऑफलाइन सुरक्षा, स्केल और बैकअप से जुड़े सवाल',
    },
  };

  const applyLanguage = function (targetLang) {
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang-btn') === targetLang);
    });
    document.querySelectorAll('[data-lang-block]').forEach(function (block) {
      block.classList.toggle('hidden', block.getAttribute('data-lang-block') !== targetLang);
    });
    const dict = HOME_I18N[targetLang];
    if (dict) {
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
          el.innerHTML = dict[key];
        }
      });
    }
    try {
      window.localStorage.setItem('bhumetric_site_lang', targetLang);
    } catch (_) {}
  };

  const langButtons = document.querySelectorAll('[data-lang-btn]');
  if (langButtons.length > 0) {
    langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-btn') || 'en');
      });
    });
    try {
      const saved = window.localStorage.getItem('bhumetric_site_lang');
      if (saved === 'hi') {
        applyLanguage('hi');
      }
    } catch (_) {}
  }

  // 3. Desktop Hover/Click QR Zoom Toggle
  const qrPill = document.getElementById('qrZoomPill');
  if (qrPill) {
    qrPill.addEventListener('click', function () {
      qrPill.classList.toggle('zoomed');
    });
  }

  // 4. Hero Interactive Phone Screen Switcher
  const phoneImg = document.getElementById('heroPhoneImg');
  const phoneTabs = document.querySelectorAll('[data-phone-src]');
  if (phoneImg && phoneTabs.length > 0) {
    phoneTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        phoneTabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        phoneImg.src = tab.getAttribute('data-phone-src') || phoneImg.src;
        phoneImg.alt = tab.getAttribute('data-phone-alt') || phoneImg.alt;
      });
    });
  }

  // 5. Screenshot Lightbox Modal
  const lightbox = document.getElementById('shotLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = function (src, title) {
    if (!lightbox || !lightboxImg || !lightboxTitle) return;
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightbox.classList.add('open');
  };

  document.querySelectorAll('[data-lightbox-src]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const src = trigger.getAttribute('data-lightbox-src');
      const title = trigger.getAttribute('data-lightbox-title') || 'BhuMetric Preview';
      if (src) openLightbox(src, title);
    });
  });

  if (phoneImg) {
    phoneImg.addEventListener('click', function () {
      openLightbox(phoneImg.src, phoneImg.alt || 'BhuMetric Preview');
    });
  }

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', function () {
      lightbox.classList.remove('open');
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        lightbox.classList.remove('open');
      }
    });
  }

  // 6. Live 64-Bit Bihar Lagga & Area Converter (matches regionalUnits.ts)
  const laggaPresetEl = document.getElementById('laggaPreset');
  const laggaCustomEl = document.getElementById('laggaCustom');
  const areaInputEl = document.getElementById('areaValueInput');
  const areaUnitEl = document.getElementById('areaUnitInput');

  const updateLaggaCalculator = function () {
    if (!laggaCustomEl || !areaInputEl || !areaUnitEl) return;
    const rawHaath = parseFloat(laggaCustomEl.value);
    const haath = Number.isFinite(rawHaath) ? Math.min(9.0, Math.max(4.0, rawHaath)) : 5.5;
    const rawVal = parseFloat(areaInputEl.value);
    const val = Number.isFinite(rawVal) && rawVal >= 0 ? rawVal : 0;
    const unit = areaUnitEl.value;

    const SQ_FEET_PER_SQ_M = 10.763910416709722;
    const SQ_FEET_PER_DECIMAL = 435.6;
    const SQ_M_PER_ACRE = 4046.8564224;
    const SQ_M_PER_HECTARE = 10000;

    const laggaFeet = haath * 1.5;
    const dhurSqFt = laggaFeet * laggaFeet;
    const dhurSqM = dhurSqFt / SQ_FEET_PER_SQ_M;
    const kathaSqFt = dhurSqFt * 20;

    let sqM = 0;
    switch (unit) {
      case 'sqM': sqM = val; break;
      case 'sqFt': sqM = val / SQ_FEET_PER_SQ_M; break;
      case 'decimal': sqM = (val * SQ_FEET_PER_DECIMAL) / SQ_FEET_PER_SQ_M; break;
      case 'acre': sqM = val * SQ_M_PER_ACRE; break;
      case 'hectare': sqM = val * SQ_M_PER_HECTARE; break;
      case 'bigha': sqM = val * dhurSqM * 400; break;
      case 'katha': sqM = val * dhurSqM * 20; break;
      case 'dhur': sqM = val * dhurSqM; break;
      case 'dhurki': sqM = (val * dhurSqM) / 20; break;
    }

    const sqFt = sqM * SQ_FEET_PER_SQ_M;
    const decimals = sqFt / SQ_FEET_PER_DECIMAL;
    const acres = sqM / SQ_M_PER_ACRE;
    const hectares = sqM / SQ_M_PER_HECTARE;
    const totalDhur = sqM / dhurSqM;
    const bigha = Math.floor(totalDhur / 400);
    const remB = totalDhur % 400;
    const katha = Math.floor(remB / 20);
    const remK = remB % 20;
    const dhur = Math.floor(remK);
    const dhurki = (remK - dhur) * 20;

    const setTxt = function (id, text) {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setTxt(
      'laggaRatioLive',
      'Lagga: ' + haath.toFixed(2).replace(/\.00$/, '') + ' Haath (' + laggaFeet.toFixed(2) + ' ft) · 1 Dhur = ' + dhurSqFt.toFixed(2) + ' sq.ft · 1 Katha = ' + kathaSqFt.toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' sq.ft'
    );
    setTxt('resComposite', bigha + ' Bigha · ' + katha + ' Katha · ' + dhur + ' Dhur · ' + dhurki.toFixed(1) + ' Dk');
    setTxt('resDecimal', decimals.toFixed(3) + ' Dec');
    setTxt('resSqFt', Math.round(sqFt).toLocaleString() + ' sq.ft');
    setTxt('resSqM', sqM.toFixed(2) + ' m²');
    setTxt('resKathaTotal', (totalDhur / 20).toFixed(3) + ' Katha');
    setTxt('resDhurTotal', totalDhur.toFixed(2) + ' Dhur');
    setTxt('resAcre', acres.toFixed(4) + ' Ac');
    setTxt('resHectare', hectares.toFixed(4) + ' Ha');
  };

  if (laggaPresetEl && laggaCustomEl) {
    laggaPresetEl.addEventListener('change', function () {
      if (laggaPresetEl.value !== 'custom') {
        laggaCustomEl.value = laggaPresetEl.value;
      }
      updateLaggaCalculator();
    });
    laggaCustomEl.addEventListener('input', function () {
      laggaPresetEl.value = 'custom';
      updateLaggaCalculator();
    });
  }
  if (areaInputEl && areaUnitEl) {
    areaInputEl.addEventListener('input', updateLaggaCalculator);
    areaUnitEl.addEventListener('change', updateLaggaCalculator);
    updateLaggaCalculator();
  }

  // 7. Before / After Perspective Slider
  const baRange = document.getElementById('baRange');
  const baBefore = document.getElementById('baBefore');
  const baDivider = document.getElementById('baDivider');
  if (baRange && baBefore && baDivider) {
    const syncSlider = function () {
      const pct = Number(baRange.value);
      baBefore.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      baDivider.style.left = pct + '%';
    };
    baRange.addEventListener('input', syncSlider);
    syncSlider();
  }

  // 8. FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('active');
      });
      if (!wasActive) {
        item.classList.add('active');
      }
    });
  });

  // 9. Changelog Category Filter Pills
  const filterPills = document.querySelectorAll('[data-filter-cat]');
  if (filterPills.length > 0) {
    filterPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        const cat = pill.getAttribute('data-filter-cat') || 'all';
        filterPills.forEach(function (p) {
          p.classList.toggle('active', p === pill);
        });
        document.querySelectorAll('[data-entry-cat]').forEach(function (entry) {
          const cats = (entry.getAttribute('data-entry-cat') || '').split(' ');
          entry.classList.toggle('hidden', cat !== 'all' && !cats.includes(cat));
        });
        document.querySelectorAll('.release-card').forEach(function (card) {
          const entries = card.querySelectorAll('[data-entry-cat]');
          if (entries.length === 0) return;
          const visibleCount = Array.prototype.filter.call(entries, function (el) {
            return !el.classList.contains('hidden');
          }).length;
          card.classList.toggle('hidden', visibleCount === 0);
        });
      });
    });
  }

  // 10. Copy SHA-256 Checksum Buttons
  document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const txt = btn.getAttribute('data-copy-text');
      if (!txt || !navigator.clipboard) return;
      navigator.clipboard.writeText(txt).then(function () {
        const prev = btn.textContent;
        btn.textContent = 'Copied ✓';
        setTimeout(function () {
          btn.textContent = prev;
        }, 1800);
      });
    });
  });

  // 11. Floating Back-to-Top Button
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    window.addEventListener('scroll', function () {
      backBtn.classList.toggle('visible', window.scrollY > 360);
    });
    backBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 12. 7-Step Interactive Field Workflow Tour
  const wfButtons = document.querySelectorAll('[data-wf-video]');
  const wfVideo = document.getElementById('tourVideo');
  const wfCaption = document.getElementById('tourStepLabel');
  const wfPlayBtn = document.getElementById('tourPlayToggle');
  const wfNextBtn = document.getElementById('tourNextStep');

  if (wfButtons.length > 0 && wfVideo) {
    let activeIdx = 0;

    const selectWorkflowStep = function (idx) {
      const target = wfButtons[idx];
      if (!target) return;
      activeIdx = idx;

      wfButtons.forEach(function (b, i) {
        const isCurrent = i === idx;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });

      const videoSrc = target.getAttribute('data-wf-video');
      const posterSrc = target.getAttribute('data-wf-poster');
      const stepLabel = target.getAttribute('data-wf-label') || 'Workflow Step';

      if (posterSrc) wfVideo.setAttribute('poster', posterSrc);
      if (videoSrc && wfVideo.getAttribute('src') !== videoSrc) {
        wfVideo.setAttribute('src', videoSrc);
        wfVideo.load();
        const p = wfVideo.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
      if (wfCaption) wfCaption.textContent = stepLabel;
      if (wfPlayBtn) wfPlayBtn.textContent = 'Pause';
    };

    wfButtons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        selectWorkflowStep(idx);
      });
    });

    if (wfPlayBtn) {
      wfPlayBtn.addEventListener('click', function () {
        if (wfVideo.paused) {
          wfVideo.play();
          wfPlayBtn.textContent = 'Pause';
        } else {
          wfVideo.pause();
          wfPlayBtn.textContent = 'Play';
        }
      });
    }

    if (wfNextBtn) {
      wfNextBtn.addEventListener('click', function () {
        selectWorkflowStep((activeIdx + 1) % wfButtons.length);
      });
    }

    document.querySelectorAll('[data-jump-step]').forEach(function (jumpBtn) {
      jumpBtn.addEventListener('click', function () {
        const stepIdx = parseInt(jumpBtn.getAttribute('data-jump-step') || '0', 10);
        if (!Number.isNaN(stepIdx)) {
          selectWorkflowStep(stepIdx);
          const tourSec = document.getElementById('workflow-tour');
          if (tourSec) tourSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }
})();
