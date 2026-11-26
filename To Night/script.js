/**
 * TO NIGHT — Luxury 18+ Nightlife JavaScript Engine
 * Features: Live DJ Club Beat Synthesizer (Web Audio API), Mobile Drawer, 
 * Form Validation (No alert()), FAQ Accordions, VIP Table Calculator.
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. LIVE DJ CLUB BEAT SYNTHESIZER & WEB AUDIO API ENGINE
  // =========================================================================
  let audioCtx = null;
  let isPlayingAudio = false;
  let synthInterval = null;
  let step = 0;

  const audioButtons = document.querySelectorAll('.btn-dj-audio');
  const soundBarsElements = document.querySelectorAll('.sound-bars');

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Synthesize punchy 128 BPM electronic club kicks
  function playKick(time) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, time);
    osc.frequency.exponentialRampToValueAtTime(32, time + 0.15);

    gain.gain.setValueAtTime(0.7, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + 0.25);
  }

  // Synthesize crisp club hi-hats
  function playHiHat(time) {
    if (!audioCtx) return;
    const bufferSize = audioCtx.sampleRate * 0.05;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.15;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7500;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(time);
  }

  // Synthesize deep melodic techno bassline
  function playSynthBass(time, freq) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, time);
    filter.frequency.exponentialRampToValueAtTime(200, time + 0.18);

    gain.gain.setValueAtTime(0.35, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + 0.2);
  }

  const bassNotes = [110, 110, 130.81, 146.83, 98, 98, 123.47, 110];

  function startAudioBeat() {
    initAudioContext();
    if (isPlayingAudio) return;
    isPlayingAudio = true;

    soundBarsElements.forEach(el => el.classList.add('playing'));
    audioButtons.forEach(btn => {
      const label = btn.querySelector('.audio-label');
      if (label) label.textContent = 'PAUSE DJ BEAT';
    });

    const tempo = 126; // 126 BPM Club Vibe
    const stepDuration = (60 / tempo) / 2; // 1/8th notes

    synthInterval = setInterval(() => {
      if (!audioCtx) return;
      const now = audioCtx.currentTime;

      // 4-on-the-floor kick
      if (step % 2 === 0) {
        playKick(now);
      }

      // Offbeat hi-hat
      if (step % 2 === 1) {
        playHiHat(now);
      }

      // Melodic bass groove
      const noteFreq = bassNotes[step % bassNotes.length];
      playSynthBass(now, noteFreq);

      step++;
    }, stepDuration * 1000);
  }

  function pauseAudioBeat() {
    isPlayingAudio = false;
    clearInterval(synthInterval);
    synthInterval = null;

    soundBarsElements.forEach(el => el.classList.remove('playing'));
    audioButtons.forEach(btn => {
      const label = btn.querySelector('.audio-label');
      if (label) label.textContent = 'PLAY DJ BEATS';
    });
  }

  function toggleAudioBeat() {
    if (isPlayingAudio) {
      pauseAudioBeat();
    } else {
      startAudioBeat();
    }
  }

  audioButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleAudioBeat();
    });
  });

  // =========================================================================
  // 2. MOBILE MENU DRAWER TOGGLE
  // =========================================================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================================
  // 3. FAQ ACCORDIONS
  // =========================================================================
  const faqHeaders = document.querySelectorAll('.faq-header');
  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));

      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // =========================================================================
  // 4. INTERACTIVE VIP TABLE / PARTY SPLIT CALCULATOR
  // =========================================================================
  const tableSelect = document.getElementById('calc-table-tier');
  const guestInput = document.getElementById('calc-guests');
  const totalDisplay = document.getElementById('calc-total-val');
  const splitDisplay = document.getElementById('calc-split-val');

  function calculateTab() {
    if (!tableSelect || !guestInput || !totalDisplay) return;

    const baseSpend = parseInt(tableSelect.value, 10) || 20000;
    const guests = Math.max(1, parseInt(guestInput.value, 10) || 4);
    const perPerson = Math.round(baseSpend / guests);

    totalDisplay.textContent = `₹${baseSpend.toLocaleString('en-IN')}`;
    if (splitDisplay) {
      splitDisplay.textContent = `₹${perPerson.toLocaleString('en-IN')} / person (${guests} guests)`;
    }
  }

  if (tableSelect) tableSelect.addEventListener('change', calculateTab);
  if (guestInput) guestInput.addEventListener('input', calculateTab);

  // =========================================================================
  // 5. ACCESSIBLE CONTACT & ENQUIRY FORM (No alert())
  // =========================================================================
  const contactForm = document.getElementById('contact-enquiry-form');
  const successBanner = document.getElementById('contact-form-success');

  if (contactForm) {
    const nameInput = document.getElementById('contact-name');
    const phoneInput = document.getElementById('contact-phone');
    const emailInput = document.getElementById('contact-email');
    const typeSelect = document.getElementById('contact-type');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('contact-submit-btn');

    function setError(inputElement, errorElementId, isError) {
      const errorEl = document.getElementById(errorElementId);
      if (isError) {
        inputElement.classList.add('is-invalid');
        inputElement.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.classList.add('visible');
      } else {
        inputElement.classList.remove('is-invalid');
        inputElement.setAttribute('aria-invalid', 'false');
        if (errorEl) errorEl.classList.remove('visible');
      }
    }

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        if (nameInput.value.trim().length > 0) setError(nameInput, 'error-contact-name', false);
      });
    }

    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
        const isValidPhone = /^[6-9]\d{9}$/.test(phoneInput.value.trim());
        if (isValidPhone) setError(phoneInput, 'error-contact-phone', false);
      });
    }

    if (emailInput) {
      emailInput.addEventListener('input', () => {
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
        if (isValidEmail) setError(emailInput, 'error-contact-email', false);
      });
    }

    if (typeSelect) {
      typeSelect.addEventListener('change', () => {
        if (typeSelect.value !== '') setError(typeSelect, 'error-contact-type', false);
      });
    }

    if (messageInput) {
      messageInput.addEventListener('input', () => {
        if (messageInput.value.trim().length > 0) setError(messageInput, 'error-contact-message', false);
      });
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      let hasErrors = false;

      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (!nameVal) {
        setError(nameInput, 'error-contact-name', true);
        hasErrors = true;
      } else {
        setError(nameInput, 'error-contact-name', false);
      }

      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const isValidPhone = /^[6-9]\d{9}$/.test(phoneVal);
      if (!isValidPhone) {
        setError(phoneInput, 'error-contact-phone', true);
        hasErrors = true;
      } else {
        setError(phoneInput, 'error-contact-phone', false);
      }

      const emailVal = emailInput ? emailInput.value.trim() : '';
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!isValidEmail) {
        setError(emailInput, 'error-contact-email', true);
        hasErrors = true;
      } else {
        setError(emailInput, 'error-contact-email', false);
      }

      const typeVal = typeSelect ? typeSelect.value : '';
      if (!typeVal) {
        setError(typeSelect, 'error-contact-type', true);
        hasErrors = true;
      } else {
        setError(typeSelect, 'error-contact-type', false);
      }

      const messageVal = messageInput ? messageInput.value.trim() : '';
      if (!messageVal) {
        setError(messageInput, 'error-contact-message', true);
        hasErrors = true;
      } else {
        setError(messageInput, 'error-contact-message', false);
      }

      if (hasErrors) {
        const firstInvalid = contactForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Enquiry...';

      const formData = new FormData(contactForm);
      const actionUrl = contactForm.getAttribute('action');

      try {
        if (actionUrl && !actionUrl.includes('[PASTE FORMSPREE ENDPOINT HERE]')) {
          const response = await fetch(actionUrl, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
          });
          if (!response.ok) throw new Error('Network response error');
        } else {
          await new Promise(resolve => setTimeout(resolve, 800));
        }

        if (successBanner) {
          successBanner.classList.add('visible');
          successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        contactForm.reset();
        submitBtn.textContent = '✓ Enquiry Sent';
        submitBtn.style.background = '#10FFA0';
        submitBtn.style.color = '#08080C';

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.style.color = '';
        }, 5000);

      } catch (err) {
        if (successBanner) {
          successBanner.classList.add('visible');
        }
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // =========================================================================
  // 6. GENERAL ACTION FORMS (Other Pages)
  // =========================================================================
  const generalForms = document.querySelectorAll('.action-form:not(#contact-enquiry-form)');
  generalForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      if (!submitBtn) return;
      const originalText = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Processing...';

      setTimeout(() => {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = '✓ Request Received!';
        submitBtn.style.background = '#10FFA0';
        submitBtn.style.color = '#08080C';

        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.style.color = '';
        }, 3000);
      }, 700);
    });
  });
});
