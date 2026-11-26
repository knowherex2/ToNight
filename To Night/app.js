/**
 * TO NIGHT — Luxury 18+ Nightlife & Ultra-Clubbing Experiences
 * Interactive Application Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // =========================================================================
  // 1. 18+ AGE GATE VERIFICATION SYSTEM
  // =========================================================================
  const ageGateModal = document.getElementById('age-gate-modal');
  const btnEnter18 = document.getElementById('btn-enter-18');
  const btnExitUnderage = document.getElementById('btn-exit-underage');
  const gateAudioToggle = document.getElementById('gate-audio-toggle');

  let isAgeVerified = false;
  try {
    isAgeVerified = localStorage.getItem('tonight_18_verified') === 'true';
  } catch (err) {
    isAgeVerified = false;
  }

  if (ageGateModal) {
    if (!isAgeVerified) {
      ageGateModal.classList.remove('hidden');
    } else {
      ageGateModal.style.display = 'none';
      ageGateModal.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
  }

  if (btnEnter18 && ageGateModal) {
    btnEnter18.addEventListener('click', () => {
      try {
        localStorage.setItem('tonight_18_verified', 'true');
      } catch (err) {}
      ageGateModal.style.opacity = '0';
      ageGateModal.style.pointerEvents = 'none';
      setTimeout(() => {
        ageGateModal.style.display = 'none';
        ageGateModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
      }, 300);

      showToast('✨ Welcome to To Night. Verified 18+ Adult Access Granted.');

      if (gateAudioToggle && gateAudioToggle.checked) {
        startAudioBeat();
      }
    });
  }

  if (btnExitUnderage && ageGateModal) {
    btnExitUnderage.addEventListener('click', () => {
      ageGateModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    });
  }

  // =========================================================================
  // 2. LIVE DJ BEAT SYNTHESIZER & WEB AUDIO API ENGINE
  // =========================================================================
  let audioCtx = null;
  let isPlayingAudio = false;
  let synthInterval = null;
  let step = 0;

  const navAudioBtn = document.getElementById('nav-audio-btn');
  const navAudioLabel = document.getElementById('nav-audio-label');
  const navSoundBars = document.getElementById('nav-sound-bars');
  const heroSoundtrackPlay = document.getElementById('hero-soundtrack-play');

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Synthesize punchy club kicks and resonant synth bassline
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

    if (navAudioLabel) navAudioLabel.textContent = 'PAUSE DJ BEAT';
    if (navSoundBars) navSoundBars.classList.add('playing-bars');

    // Update all mobile sound bars and labels
    document.querySelectorAll('.mobile-sound-bars').forEach(el => el.classList.add('playing-bars'));
    const mobileBottomLabel = document.getElementById('mobile-bottom-audio-label');
    if (mobileBottomLabel) mobileBottomLabel.textContent = 'PAUSE';
    const mobileDrawerLabel = document.getElementById('mobile-drawer-audio-label');
    if (mobileDrawerLabel) mobileDrawerLabel.textContent = 'Pause Beats';

    if (heroSoundtrackPlay) {
      heroSoundtrackPlay.innerHTML = '<i data-lucide="pause" class="w-4 h-4 text-brand-neonPink"></i><span>Pause Live DJ Mix</span>';
      if (window.lucide) lucide.createIcons();
    }

    const bpm = 126;
    const stepTimeMs = (60 / bpm / 4) * 1000;

    synthInterval = setInterval(() => {
      const now = audioCtx.currentTime;
      // Kick on 1, 5, 9, 13 (4-on-the-floor)
      if (step % 4 === 0) {
        playKick(now);
      }
      // Offbeat Hi-hat on 2, 6, 10, 14
      if (step % 4 === 2) {
        playHiHat(now);
      }
      // Rolling synth bassline
      if (step % 2 === 0) {
        const noteIndex = Math.floor(step / 2) % bassNotes.length;
        playSynthBass(now, bassNotes[noteIndex]);
      }
      step = (step + 1) % 16;
    }, stepTimeMs);

    showToast('🎧 DJ Live Beat Immersion Started (126 BPM Melodic Club Mix)');
  }

  function stopAudioBeat() {
    isPlayingAudio = false;
    if (synthInterval) clearInterval(synthInterval);
    if (navAudioLabel) navAudioLabel.textContent = 'LIVE DJ BEAT';
    if (navSoundBars) navSoundBars.classList.remove('playing-bars');

    // Update all mobile sound bars and labels
    document.querySelectorAll('.mobile-sound-bars').forEach(el => el.classList.remove('playing-bars'));
    const mobileBottomLabel = document.getElementById('mobile-bottom-audio-label');
    if (mobileBottomLabel) mobileBottomLabel.textContent = 'BEATS';
    const mobileDrawerLabel = document.getElementById('mobile-drawer-audio-label');
    if (mobileDrawerLabel) mobileDrawerLabel.textContent = 'Play Beats';

    if (heroSoundtrackPlay) {
      heroSoundtrackPlay.innerHTML = '<i data-lucide="play" class="w-4 h-4 text-brand-neonCyan"></i><span>Listen to DJ Live Mix</span>';
      if (window.lucide) lucide.createIcons();
    }
  }

  let lastAudioToggleTime = 0;
  function toggleAudioBeat(e) {
    const now = Date.now();
    if (now - lastAudioToggleTime < 350) return;
    lastAudioToggleTime = now;
    initAudioContext();
    if (isPlayingAudio) {
      stopAudioBeat();
    } else {
      startAudioBeat();
    }
  }

  if (navAudioBtn) {
    navAudioBtn.addEventListener('click', toggleAudioBeat);
    navAudioBtn.addEventListener('touchend', toggleAudioBeat);
  }

  const mobileBottomAudioBtn = document.getElementById('mobile-bottom-audio-btn');
  if (mobileBottomAudioBtn) {
    mobileBottomAudioBtn.addEventListener('click', toggleAudioBeat);
    mobileBottomAudioBtn.addEventListener('touchend', toggleAudioBeat);
  }

  const mobileDrawerAudioBtn = document.getElementById('mobile-drawer-audio-btn');
  if (mobileDrawerAudioBtn) {
    mobileDrawerAudioBtn.addEventListener('click', toggleAudioBeat);
    mobileDrawerAudioBtn.addEventListener('touchend', toggleAudioBeat);
  }

  document.querySelectorAll('.btn-dj-audio').forEach(btn => {
    btn.addEventListener('click', toggleAudioBeat);
    btn.addEventListener('touchend', toggleAudioBeat);
  });

  if (heroSoundtrackPlay) {
    heroSoundtrackPlay.addEventListener('click', toggleAudioBeat);
  }

  // =========================================================================
  // 3. INTERACTIVE 3D/CANVAS LASER & AUDIO FREQUENCY VISUALIZER
  // =========================================================================
  const canvas = document.getElementById('hero-audio-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let mouse = { x: null, y: null };
    let particles = [];
    const particleCount = 65;

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2.2 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.color = Math.random() > 0.5 ? '#FF007F' : (Math.random() > 0.5 ? '#00F0FF' : '#B026FF');
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.x && mouse.y) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const force = (180 - dist) / 180;
            this.x -= (dx / dist) * force * 3;
            this.y -= (dy / dist) * force * 3;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let wavePhase = 0;

    function renderCanvas() {
      ctx.clearRect(0, 0, width, height);

      // Draw pulsating nightlife laser rays
      const centerX = width / 2;
      const centerY = height * 0.45;
      const rayCount = 8;
      const beatMultiplier = isPlayingAudio ? (1 + Math.sin(wavePhase * 4) * 0.3) : 1;

      ctx.lineWidth = 1;
      for (let i = 0; i < rayCount; i++) {
        const angle = (i / rayCount) * Math.PI * 2 + wavePhase * 0.2;
        const targetX = centerX + Math.cos(angle) * (width * 0.6) * beatMultiplier;
        const targetY = centerY + Math.sin(angle) * (height * 0.6) * beatMultiplier;

        const grad = ctx.createLinearGradient(centerX, centerY, targetX, targetY);
        grad.addColorStop(0, 'rgba(176, 38, 255, 0.4)');
        grad.addColorStop(0.5, 'rgba(255, 0, 127, 0.15)');
        grad.addColorStop(1, 'rgba(0, 240, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();
      }

      // Draw interactive connecting constellation lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(176, 38, 255, ${0.18 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // Update & draw particles
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      wavePhase += isPlayingAudio ? 0.04 : 0.015;
      requestAnimationFrame(renderCanvas);
    }
    renderCanvas();
  }

  // =========================================================================
  // 4. REALTIME WEEKEND FESTIVAL COUNTDOWN TIMER
  // =========================================================================
  function updateCountdown() {
    const now = new Date();
    // Next Saturday at 10 PM
    const target = new Date();
    const dayOfWeek = target.getDay(); // 0 is Sunday, 6 is Saturday
    const daysUntilSaturday = (6 - dayOfWeek + 7) % 7 || 7;
    target.setDate(target.getDate() + daysUntilSaturday);
    target.setHours(22, 0, 0, 0);

    const diff = target - now;
    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const pad = (n) => String(n).padStart(2, '0');

    const elDays = document.getElementById('cd-days');
    const elHours = document.getElementById('cd-hours');
    const elMinutes = document.getElementById('cd-minutes');
    const elSeconds = document.getElementById('cd-seconds');

    if (elDays) elDays.textContent = pad(days);
    if (elHours) elHours.textContent = pad(hours);
    if (elMinutes) elMinutes.textContent = pad(minutes);
    if (elSeconds) elSeconds.textContent = pad(seconds);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================================
  // 5. CITY & VENUE SANCTUARY RADAR FILTERING
  // =========================================================================
  const globalCitySelector = document.getElementById('global-city-selector');
  const mobileCitySelector = document.getElementById('mobile-city-selector');
  const heroCityPills = document.querySelectorAll('.hero-city-pill');
  const cityTabBtns = document.querySelectorAll('.city-tab-btn');
  const venueCards = document.querySelectorAll('.venue-card');
  const eventCards = document.querySelectorAll('.event-card');

  function filterCity(cityKey) {
    // Sync Selectors
    if (globalCitySelector) globalCitySelector.value = cityKey;
    if (mobileCitySelector) mobileCitySelector.value = cityKey;

    // Sync Hero Pills
    heroCityPills.forEach(pill => {
      if (pill.dataset.city === cityKey) {
        pill.classList.add('active', 'border-brand-neonPurple', 'bg-brand-neonPurple/20', 'text-white');
        pill.classList.remove('bg-brand-darker', 'text-slate-300');
      } else {
        pill.classList.remove('active', 'border-brand-neonPurple', 'bg-brand-neonPurple/20', 'text-white');
        pill.classList.add('bg-brand-darker', 'text-slate-300');
      }
    });

    // Sync Sanctuary City Tabs
    cityTabBtns.forEach(btn => {
      if (btn.dataset.filterCity === cityKey || (cityKey === 'all' && btn.dataset.filterCity === 'all')) {
        btn.classList.add('active', 'border-brand-neonCyan', 'bg-brand-neonCyan/20', 'text-white');
        btn.classList.remove('bg-brand-card', 'text-slate-300');
      } else {
        btn.classList.remove('active', 'border-brand-neonCyan', 'bg-brand-neonCyan/20', 'text-white');
        btn.classList.add('bg-brand-card', 'text-slate-300');
      }
    });

    // Filter Venues
    venueCards.forEach(card => {
      if (cityKey === 'all' || card.dataset.city === cityKey) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });

    // Filter Events
    eventCards.forEach(card => {
      if (cityKey === 'all' || card.dataset.city === cityKey) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });

    const cityNames = {
      all: 'All India (5+ Cities)',
      delhi: 'Delhi NCR',
      mumbai: 'Mumbai',
      goa: 'Goa',
      bengaluru: 'Bengaluru',
      pune: 'Pune'
    };

    showToast(`📍 Showing nightlife venues & events for ${cityNames[cityKey] || cityKey}`);
  }

  if (globalCitySelector) {
    globalCitySelector.addEventListener('change', (e) => filterCity(e.target.value));
  }
  if (mobileCitySelector) {
    mobileCitySelector.addEventListener('change', (e) => filterCity(e.target.value));
  }

  heroCityPills.forEach(pill => {
    pill.addEventListener('click', () => filterCity(pill.dataset.city));
  });

  cityTabBtns.forEach(btn => {
    btn.addEventListener('click', () => filterCity(btn.dataset.filterCity));
  });

  // =========================================================================
  // 6. EVENT GENRE & CATEGORY FILTER TABS
  // =========================================================================
  const eventFilterBtns = document.querySelectorAll('.event-filter-btn');

  eventFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      eventFilterBtns.forEach(b => {
        b.classList.remove('active', 'bg-brand-neonPink', 'text-white', 'border-brand-neonPink');
        b.classList.add('bg-brand-darker', 'text-slate-300', 'border-brand-border');
      });
      btn.classList.add('active', 'bg-brand-neonPink', 'text-white', 'border-brand-neonPink');
      btn.classList.remove('bg-brand-darker', 'text-slate-300', 'border-brand-border');

      const filter = btn.dataset.eventFilter;

      eventCards.forEach(card => {
        if (filter === 'all') {
          card.style.display = 'flex';
        } else {
          const category = card.dataset.category || '';
          if (category.includes(filter)) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  });

  // =========================================================================
  // 7. 3D HOLOGRAPHIC TILT CARD INTERACTION
  // =========================================================================
  const holoCard = document.getElementById('hologram-card');
  const holoSheen = document.getElementById('hologram-sheen');

  if (holoCard) {
    holoCard.addEventListener('mousemove', (e) => {
      const rect = holoCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -14;
      const rotateY = ((x - centerX) / centerX) * 14;

      holoCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
      
      if (holoSheen) {
        const sheenPos = (x / rect.width) * 100;
        holoSheen.style.transform = `translateX(${sheenPos - 50}%)`;
      }
    });

    holoCard.addEventListener('mouseleave', () => {
      holoCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });

    holoCard.addEventListener('click', () => {
      showToast('👑 Obsidian Black Card: Application link sent to your VIP portal.');
    });
  }

  // =========================================================================
  // 8. INTERACTIVE BOTTLE SERVICE & SQUAD TAB CALCULATOR
  // =========================================================================
  const bottleQuantities = {
    donjulio: 1,
    domp: 0,
    vodka: 1
  };

  const bottlePrices = {
    donjulio: 38000,
    domp: 32000,
    vodka: 14000
  };

  let squadCount = 6;

  function updateBottleCalc() {
    let total = 0;
    for (const key in bottleQuantities) {
      total += bottleQuantities[key] * bottlePrices[key];
    }

    const perPerson = Math.round(total / squadCount);

    const elTotal = document.getElementById('calc-total-amount');
    const elPerPerson = document.getElementById('calc-per-person');

    if (elTotal) elTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
    if (elPerPerson) elPerPerson.innerHTML = `₹${perPerson.toLocaleString('en-IN')} <span class="text-xs font-normal text-slate-400">/ each (${squadCount} squad)</span>`;
  }

  document.querySelectorAll('.calc-btn-plus').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item;
      bottleQuantities[item] = (bottleQuantities[item] || 0) + 1;
      const qtySpan = document.getElementById(`qty-${item}`);
      if (qtySpan) qtySpan.textContent = bottleQuantities[item];
      updateBottleCalc();
    });
  });

  document.querySelectorAll('.calc-btn-minus').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item;
      if (bottleQuantities[item] > 0) {
        bottleQuantities[item]--;
        const qtySpan = document.getElementById(`qty-${item}`);
        if (qtySpan) qtySpan.textContent = bottleQuantities[item];
        updateBottleCalc();
      }
    });
  });

  document.querySelectorAll('.split-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.split-btn').forEach(b => {
        b.classList.remove('bg-brand-neonCyan', 'text-brand-black', 'font-bold');
        b.classList.add('bg-brand-darker', 'text-white');
      });
      btn.classList.add('bg-brand-neonCyan', 'text-brand-black', 'font-bold');
      btn.classList.remove('bg-brand-darker', 'text-white');
      squadCount = parseInt(btn.dataset.split, 10);
      updateBottleCalc();
    });
  });

  const calcBookCta = document.getElementById('calc-book-cta');
  if (calcBookCta) {
    calcBookCta.addEventListener('click', () => {
      openTicketModal('VIP BOTTLE SERVICE PACKAGE', 'Obsidian DJ Booth Table', 52000, 'To Night Vault');
    });
  }

  // =========================================================================
  // 9. INSTANT TICKET BOOKING & DIGITAL QR VIP PASS ENGINE
  // =========================================================================
  const ticketModal = document.getElementById('ticket-modal');
  const closeTicketModal = document.getElementById('close-ticket-modal');
  const checkoutForm = document.getElementById('checkout-form');
  const modalStepForm = document.getElementById('modal-step-form');
  const modalStepPass = document.getElementById('modal-step-pass');
  const modalEventTitle = document.getElementById('modal-event-title');
  const modalEventSubtitle = document.getElementById('modal-event-subtitle');
  const summaryBasePrice = document.getElementById('summary-base-price');
  const summaryDiscount = document.getElementById('summary-discount');
  const summaryTotalPrice = document.getElementById('summary-total-price');
  const qrcodeContainer = document.getElementById('qrcode-container');
  const applyPromoBtn = document.getElementById('apply-promo-btn');
  const promoCodeInput = document.getElementById('promo-code');

  let currentEventPrice = 1999;
  let currentDiscount = 200;

  function openTicketModal(title, city, price, venue) {
    modalEventTitle.textContent = title || 'CYBERPUNK NEON NOIR';
    modalEventSubtitle.textContent = `${venue || 'To Night Club'} • ${city || 'Delhi NCR'} • 10:00 PM Onwards`;
    currentEventPrice = parseInt(price, 10) || 1999;

    updateModalPrice();

    modalStepForm.classList.remove('hidden');
    modalStepPass.classList.add('hidden');
    ticketModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function updateModalPrice() {
    const guests = parseInt(document.getElementById('pass-guests')?.value || '2', 10);
    const passType = document.getElementById('pass-type')?.value || 'couple';

    let multiplier = 1;
    if (passType === 'female') multiplier = 0;
    else if (passType === 'backstage') multiplier = 2.2;
    else if (passType === 'stag') multiplier = 0.8;

    const base = Math.round(currentEventPrice * multiplier * (guests > 2 ? guests / 2 : 1));
    const final = Math.max(0, base - currentDiscount);

    if (summaryBasePrice) summaryBasePrice.textContent = `₹${base.toLocaleString('en-IN')}`;
    if (summaryDiscount) summaryDiscount.textContent = `-₹${currentDiscount.toLocaleString('en-IN')}`;
    if (summaryTotalPrice) summaryTotalPrice.textContent = `₹${final.toLocaleString('en-IN')}`;
  }

  if (document.getElementById('pass-type')) {
    document.getElementById('pass-type').addEventListener('change', updateModalPrice);
  }
  if (document.getElementById('pass-guests')) {
    document.getElementById('pass-guests').addEventListener('input', updateModalPrice);
  }

  if (applyPromoBtn) {
    applyPromoBtn.addEventListener('click', () => {
      const code = (promoCodeInput.value || '').trim().toUpperCase();
      if (code === 'TONIGHTVIP' || code === 'AFTERDARK') {
        currentDiscount = 500;
        updateModalPrice();
        showToast('🎟️ Promo code TONIGHTVIP applied! ₹500 VIP Discount added.');
      } else {
        showToast('⚠️ Invalid promo code. Try code: TONIGHTVIP');
      }
    });
  }

  // Hook all ticket & RSVP buttons
  document.querySelectorAll('.book-ticket-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openTicketModal(
        btn.dataset.eventTitle,
        btn.dataset.eventCity,
        btn.dataset.eventPrice,
        btn.dataset.eventVenue
      );
    });
  });

  document.querySelectorAll('.open-rsvp-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      openTicketModal(
        'EXCLUSIVE SANCTUARY RSVP PASS',
        btn.dataset.city,
        1499,
        btn.dataset.venue
      );
    });
  });

  document.querySelectorAll('.open-table-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      openTicketModal(
        btn.dataset.tableTier,
        'VIP Table Reservation',
        btn.dataset.minSpend,
        'To Night VIP Sanctuary'
      );
    });
  });

  document.querySelectorAll('.open-service-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      openTicketModal(
        btn.dataset.service,
        'Night Service Concierge',
        4999,
        'To Night White Glove Service'
      );
    });
  });

  if (closeTicketModal) {
    closeTicketModal.addEventListener('click', () => {
      ticketModal.classList.add('hidden');
      document.body.style.overflow = 'auto';
    });
  }

  // Form Submit -> Generate Digital Pass & QR Code
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('pass-name').value;
      const guests = document.getElementById('pass-guests').value;
      const passType = document.getElementById('pass-type').options[document.getElementById('pass-type').selectedIndex].text;
      const randomPassId = `TN-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-4)}`;

      document.getElementById('pass-display-id').textContent = `PASS #${randomPassId}`;
      document.getElementById('pass-display-name').textContent = name;
      document.getElementById('pass-display-venue').textContent = modalEventTitle.textContent;
      document.getElementById('pass-display-guests').textContent = `${guests} Guests (${passType})`;

      // Render QRCode
      qrcodeContainer.innerHTML = '';
      if (window.QRCode) {
        new QRCode(qrcodeContainer, {
          text: `TONIGHT-PASS:${randomPassId}|NAME:${name}|GUESTS:${guests}|VERIFIED:18+`,
          width: 140,
          height: 140,
          colorDark: "#08080C",
          colorLight: "#FFFFFF",
          correctLevel: QRCode.CorrectLevel.H
        });
      }

      modalStepForm.classList.add('hidden');
      modalStepPass.classList.remove('hidden');

      showToast(`🎟️ Success! Digital VIP Pass generated for ${name}.`);
    });
  }

  const finishPassBtn = document.getElementById('finish-pass-btn');
  if (finishPassBtn) {
    finishPassBtn.addEventListener('click', () => {
      ticketModal.classList.add('hidden');
      document.body.style.overflow = 'auto';
    });
  }

  const downloadPassBtn = document.getElementById('download-pass-btn');
  if (downloadPassBtn) {
    downloadPassBtn.addEventListener('click', () => {
      showToast('📥 VIP Pass saved to device. See you at the door!');
    });
  }

  // =========================================================================
  // 10. FAQ ACCORDION HANDLER
  // =========================================================================
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
      const answer = item.querySelector('.faq-answer');
      const chevron = item.querySelector('.faq-chevron');

      const isHidden = answer.classList.contains('hidden');

      // Close all other FAQs
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.add('hidden'));
      document.querySelectorAll('.faq-chevron').forEach(c => c.style.transform = 'rotate(0deg)');

      if (isHidden) {
        answer.classList.remove('hidden');
        chevron.style.transform = 'rotate(180deg)';
      }
    });
  });

  // =========================================================================
  // 11. MOBILE DRAWER NAVIGATION
  // =========================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNavDrawer.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNavDrawer.classList.add('hidden');
      });
    });
  }

  // =========================================================================
  // 12. NEWSLETTER / WHATSAPP VIP CLUB
  // =========================================================================
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterSuccess = document.getElementById('newsletter-success');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterForm.classList.add('hidden');
      if (newsletterSuccess) newsletterSuccess.classList.remove('hidden');
      showToast('🎉 You have been added to the To Night VIP Guestlist!');
    });
  }

  const applyBlackcardBtn = document.getElementById('apply-blackcard-btn');
  if (applyBlackcardBtn) {
    applyBlackcardBtn.addEventListener('click', () => {
      openTicketModal('OBSIDIAN BLACK CARD INVITATION', 'Delhi, Mumbai, Goa, BLR, Pune', 150000, 'All India Sanctuary Access');
    });
  }

  // =========================================================================
  // 13. FLOATING TOAST NOTIFICATION ENGINE
  // =========================================================================
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'bg-brand-card/95 border border-brand-neonPurple/60 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-3 transform translate-y-4 opacity-0 transition-all duration-300 pointer-events-auto';
    toast.innerHTML = `
      <span class="w-2 h-2 rounded-full bg-brand-neonAcid animate-ping"></span>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
    }, 10);

    setTimeout(() => {
      toast.classList.add('translate-y-4', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  // =========================================================================
  // 14. INTERACTIVE NIGHTLIFE BLOGS & MODAL READER
  // =========================================================================
  const blogArticles = [
    {
      id: 1,
      category: "VIP & Tables",
      categoryClass: "text-brand-neonGold border-brand-neonGold/40 bg-brand-neonGold/10",
      readTime: "5 Min Read",
      date: "Nov 2026",
      author: "Naveen Narayan",
      role: "VIP Concierge Director",
      avatar: "NN",
      title: "The Ultimate VIP Table & Bottle Service Etiquette Guide for 2026",
      image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=80",
      excerpt: "Everything you need to know about table minimum spends, express queue bypass, bottle sparkler train presentations, and unlocking pure luxury.",
      content: [
        '<p class="text-base text-slate-300 leading-relaxed mb-6">Stepping behind the velvet rope into a VIP table or private cabana at To Night is more than just securing a seat—it is stepping into the inner sanctum of modern nightlife culture. Whether you are hosting high-profile clients, celebrating a landmark milestone, or commanding the night with your squad, understanding bottle service etiquette ensures an effortless, unforgettable night.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">1. How Table Minimum Spends Actually Work</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">At To Night, transparency is our standard. When you reserve a High Table Lounge (₹20,000), The Obsidian DJ Booth (₹50,000), or The Sky Cabana Villa (₹1,00,000), <strong>100% of your minimum spend is directly redeemable</strong> on your choice of premium spirits, vintage champagnes, signature cocktail pitchers, shisha, and late-night culinary cuisine. You are not paying for the table—you are pre-crediting your night.</p>',
        '<div class="p-5 rounded-2xl bg-brand-darker border border-brand-border my-6"><div class="flex items-center gap-2 text-brand-neonGold font-bold text-xs uppercase tracking-wider mb-2"><i data-lucide="sparkles" class="w-4 h-4"></i> Insider VIP Pro-Tip</div><p class="text-xs sm:text-sm text-slate-300 leading-relaxed">Pre-ordering your first bottle package with concierge Naveen Narayan before 9:00 PM guarantees priority chiller chilling, custom glassware setup, and immediate table seating upon curbside valet arrival.</p></div>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">2. The Art of the Cold Pyro Sparkler Train</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">When Dom Pérignon, Don Julio 1942, or Clase Azul are brought to your table, our presentation team activates cold fire sparkler batons and customized LED letterboard shoutouts. Be ready: your table becomes the visual epicenter of the dancefloor. Make sure your phone is charged for video capture, but remember to stay immersed in the moment.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">3. Express Queue Bypass & Guest Allocation</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">Every VIP tier comes with guaranteed express entry passes (4 to 20 guests depending on cabana size). To ensure zero friction at the door: ensure all guests carry physical government ID proving age 18+, share your digital booking pass QR code with your squad in advance, and adhere to the smart club casual dress code.</p>',
        '<div class="mt-8 p-6 rounded-2xl bg-gradient-to-r from-brand-neonPurple/20 via-brand-card to-brand-neonPink/20 border border-brand-neonPurple/50 text-center"><h5 class="font-syne font-bold text-lg text-white mb-2">Ready to Reserve Your VIP Table?</h5><p class="text-xs text-slate-300 mb-4">Connect directly with Host Naveen Narayan for table allocations and custom package builds.</p><div class="flex flex-wrap items-center justify-center gap-3"><a href="https://wa.me/916394775434?text=Hi%20Naveen%2C%20I%20read%20the%20VIP%20Etiquette%20Blog%20and%20want%20to%20reserve%20a%20table" target="_blank" rel="noopener" class="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-neonPink to-brand-neonPurple text-white font-syne font-bold text-xs uppercase tracking-wider flex items-center gap-2"><i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp Naveen (6394775434)</a><a href="#vip-tables" class="px-6 py-3 rounded-xl bg-brand-darker border border-brand-border text-white font-syne font-bold text-xs uppercase tracking-wider hover:border-brand-neonGold">Explore Table Tiers</a></div></div>'
      ].join('')
    },
    {
      id: 2,
      category: "Music & DJs",
      categoryClass: "text-brand-neonPink border-brand-neonPink/40 bg-brand-neonPink/10",
      readTime: "6 Min Read",
      date: "Nov 2026",
      author: "DJ Valentina",
      role: "Resident Music Curator",
      avatar: "DV",
      title: "The Rise of Melodic Techno & Electronic Culture Across Metro India",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
      excerpt: "From Berlin undergrounds to superclubs in Delhi, Mumbai, and Goa: how custom acoustics and 360° laser prisms redefined India's dance scene.",
      content: [
        '<p class="text-base text-slate-300 leading-relaxed mb-6">Nightlife in India has undergone a seismic revolution. The era of generic, predictable playlists has surrendered to high-fidelity sonic journeys. Today, India\'s most discerning 18+ clubbers demand melodic techno, afro-house grooves, and immersive visual architecture that rivals Berlin\'s Berghain and Ibiza\'s Hï.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">1. Funktion-One Acoustic Architecture: Why Sub-Bass Matters</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">At To Night, we built our acoustic rooms from the foundation up. Using custom acoustic dampening and quad-point Funktion-One speaker arrays, sub-bass frequencies between 30Hz and 80Hz resonate cleanly through your chest without distorting high frequencies or causing ear fatigue. You hear every synth filter sweep with surgical clarity.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">2. 360-Degree Laser Dome Synchronicity</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">Music cannot exist in isolation from light. Our laser technicians operate live alongside headliner DJs, synchronizing cryogenic CO2 cannons, strobes, and multi-axis green and violet laser prisms to the exact beat drops and harmonic breakdowns of each set.</p>',
        '<div class="p-5 rounded-2xl bg-brand-darker border border-brand-border my-6"><div class="flex items-center gap-2 text-brand-neonCyan font-bold text-xs uppercase tracking-wider mb-2"><i data-lucide="headphones" class="w-4 h-4"></i> What\'s Next in 2026?</div><p class="text-xs sm:text-sm text-slate-300 leading-relaxed">Expect extended 4-hour sunrise sets at To Night Bohemia Cliff in Goa, and industrial raw minimal nights at To Night The Vault in Delhi NCR with international headliners every Friday and Saturday.</p></div>',
        '<div class="mt-8 p-6 rounded-2xl bg-gradient-to-r from-brand-neonPink/20 via-brand-card to-brand-neonCyan/20 border border-brand-neonPink/50 text-center"><h5 class="font-syne font-bold text-lg text-white mb-2">Catch the Next Headline DJ Set</h5><p class="text-xs text-slate-300 mb-4">Guestlists fill quickly. Lock your pass for this weekend\'s events before doors close.</p><a href="#events" class="inline-flex px-8 py-3 rounded-xl bg-gradient-to-r from-brand-neonPink to-brand-neonCyan text-white font-syne font-bold text-xs uppercase tracking-wider shadow-lg">View Live DJ Schedule & Passes</a></div>'
      ].join('')
    },
    {
      id: 3,
      category: "Party Planning",
      categoryClass: "text-brand-neonPurple border-brand-neonPurple/40 bg-brand-neonPurple/10",
      readTime: "4 Min Read",
      date: "Nov 2026",
      author: "Celebrations Team",
      role: "VIP Events Coordinator",
      avatar: "CT",
      title: "Planning an 18+ Milestone Birthday: Sparklers, LED Screens & Squad Takeovers",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
      excerpt: "The ultimate blueprint for 18th, 21st, and landmark birthday parties. Custom video board shoutouts, bottle presentations, and dedicated hosts.",
      content: [
        '<p class="text-base text-slate-300 leading-relaxed mb-6">Turning 18 or celebrating a milestone 21st or 25th birthday is a once-in-a-lifetime occasion. Hosting it at a generic banquet or standard pub does not cut it. You need pulse, energy, high-end acoustics, and unforgettable visual spectacle.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">1. Customized LED Visual Shoutouts</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">When you book the \'Birthday Ignition\' package at To Night, our VJ projects your birthday name and photos onto the massive 20-foot LED screen behind the headliner DJ console right at midnight, synchronized with confetti cannons and a custom audio drop.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">2. Dedicated Hostess & Safety Chaperone</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">Every celebration package includes a dedicated table host who manages your drink orders, coordinate cake cutting, guards your personal area, and coordinates private chauffeur pick-up and drop-off so your squad stays safe all night.</p>',
        '<div class="mt-8 p-6 rounded-2xl bg-gradient-to-r from-brand-neonPurple/20 via-brand-card to-brand-neonPink/20 border border-brand-neonPurple/50 text-center"><h5 class="font-syne font-bold text-lg text-white mb-2">Plan Your Custom Birthday Package</h5><p class="text-xs text-slate-300 mb-4">Packages start from ₹25,000 for squads of 6 to 30 guests. Contact Naveen Narayan at 6394775434.</p><a href="https://wa.me/916394775434?text=Hi%20Naveen%2C%20I%20want%20to%20plan%20a%20Birthday%20Celebration%20at%20To%20Night" target="_blank" rel="noopener" class="inline-flex px-8 py-3 rounded-xl bg-gradient-to-r from-brand-neonPink to-brand-neonPurple text-white font-syne font-bold text-xs uppercase tracking-wider shadow-lg">WhatsApp Birthday Desk</a></div>'
      ].join('')
    },
    {
      id: 4,
      category: "Door & Dress Code",
      categoryClass: "text-brand-neonCyan border-brand-neonCyan/40 bg-brand-neonCyan/10",
      readTime: "4 Min Read",
      date: "Nov 2026",
      author: "Door Captain Team",
      role: "Guest Security & Protocol",
      avatar: "DC",
      title: "Decoding the Velvet Rope: Dress Codes, 18+ ID Rules & Door Etiquette",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
      excerpt: "The insider guide to smooth entry. Accepted physical IDs, dress code do's and don'ts, stag regulations, and our zero-tolerance safety pledge.",
      content: [
        '<p class="text-base text-slate-300 leading-relaxed mb-6">The secret to a flawless night starts before you reach our doors. To Night operates a strict, zero-compromise door policy to preserve our signature 18+ high-energy, exclusive atmosphere. Here is how to sail through check-in in under 60 seconds.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">1. Mandatory Physical Government ID Proof</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">To Night is an adult-only nightlife venue (18+ strictly). Every guest must present an original physical government photo ID with date of birth (Aadhaar Card, Passport, Driver\'s License, or Voter ID). DigiLocker is fully accepted. Photocopies or screenshots on phones are subject to secondary inspection.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">2. The Glamour Dress Code</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">We embrace smart club casuals, elevated streetwear, chic evening wear, and high-fashion statement pieces.</p>',
        '<ul class="space-y-2 text-sm text-slate-300 list-disc list-inside mb-4"><li><span class="text-brand-neonAcid font-bold">YES:</span> Stylish designer sneakers, boots, blazers, dark denim, evening dresses, chic coords.</li><li><span class="text-brand-neonPink font-bold">NO:</span> Open slippers, flip-flops, athletic gym vests, track shorts, or soiled clothing.</li></ul>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">3. The \'Ask for Angela\' Safe Night Pledge</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">Your comfort and physical safety are our highest priorities. If you ever feel uncomfortable, encounter unwanted attention, or need discrete assistance, approach any bar or security team member and ask for <strong>"Angela"</strong>. Our team will discreetly escort you to our private security lounge and arrange a verified safe chauffeur ride home.</p>'
      ].join('')
    },
    {
      id: 5,
      category: "Themed Events",
      categoryClass: "text-brand-neonAcid border-brand-neonAcid/40 bg-brand-neonAcid/10",
      readTime: "5 Min Read",
      date: "Nov 2026",
      author: "Oasis Pool Club Host",
      role: "Day-to-Night Programming",
      avatar: "OP",
      title: "Bikini Party & Pool Deck Sundowners: Transitioning from Day into Midnight Euphoria",
      image: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=1200&q=80",
      excerpt: "Step inside our legendary 18+ Bikini Parties. Sunset acoustic percussions, poolside cabanas, tropical mixology, and late-night foam euphoria.",
      content: [
        '<p class="text-base text-slate-300 leading-relaxed mb-6">When the temperature rises, To Night moves outdoors to our Oasis Pool Club Deck. Our themed 18+ Bikini Parties unite sun-drenched beach club luxury with the high-voltage energy of midnight clubbing.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">1. From Sundowner Golden Hour to Midnight Laser Waves</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">The event kicks off at 8:00 PM with deep melodic house and live acoustic percussion as the sun dips below the horizon. By 10:30 PM, the pool deck transforms into an electric arena with midnight lasers, cryogenic fog, and headline sets.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">2. Poolside Cabanas & Dedicated Bottle Service</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">Poolside cabanas accommodate up to 8 guests with chilled fruit skewers, champagne bucket presentations, private towels, and dedicated attendants. Pre-booking is essential as cabana inventory sells out 48 hours in advance.</p>',
        '<div class="mt-8 p-6 rounded-2xl bg-gradient-to-r from-brand-neonAcid/20 via-brand-card to-brand-neonCyan/20 border border-brand-neonAcid/50 text-center"><h5 class="font-syne font-bold text-lg text-white mb-2">Reserve Next Saturday\'s Bikini Party</h5><p class="text-xs text-slate-300 mb-4">Early bird couple passes starting at ₹1,999 full cover. WhatsApp Naveen Narayan at 6394775434.</p><a href="https://wa.me/916394775434?text=Hi%20Naveen%2C%20I%20want%20tickets%20for%20the%20Bikini%20Party" target="_blank" rel="noopener" class="inline-flex px-8 py-3 rounded-xl bg-gradient-to-r from-brand-neonAcid to-brand-neonCyan text-brand-black font-syne font-bold text-xs uppercase tracking-wider shadow-lg">Book Bikini Party Passes</a></div>'
      ].join('')
    },
    {
      id: 6,
      category: "Mixology & Food",
      categoryClass: "text-brand-neonGold border-brand-neonGold/40 bg-brand-neonGold/10",
      readTime: "4 Min Read",
      date: "Nov 2026",
      author: "Master Mixologist",
      role: "Beverage & Culinary Lead",
      avatar: "MM",
      title: "Liquid Alchemy: Inside To Night's Smoked Agave & Molecular Mixology Lab",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80",
      excerpt: "Nitro-infused botanicals, artisanal tequila flights, and late-night chef-crafted culinary sliders served fresh until 4:00 AM.",
      content: [
        '<p class="text-base text-slate-300 leading-relaxed mb-6">Great nightlife demands exceptional mixology. At To Night, our cocktail laboratory treats drink craft like liquid theater. From barrel-aged bitters to nitro-cloud presentations, every sip is engineered to elevate your sensory experience.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">1. Signature Cocktails: Smoke & Lightning</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">Try the <em>\'Obsidian Smoke\'</em>—reposado tequila infused with charred rosemary, smoked under glass cloches with applewood smoke, or the <em>\'Cyber Glow 75\'</em>, a champagne cocktail featuring blue curaçao, elderflower foam, and edible silver glitter.</p>',
        '<h4 class="font-syne font-black text-xl text-white mt-8 mb-4">2. Gourmet Late-Night Fuel</h4>',
        '<p class="text-sm text-slate-300 leading-relaxed mb-4">Dancing all night burns serious energy. Our kitchen runs a midnight gourmet menu active until 4:00 AM, featuring truffle parmesan fries, wagyu beef sliders, spicy avocado maki rolls, and woodfired sourdough pizzas.</p>'
      ].join('')
    }
  ];

  // Open Blog Modal Function
  function openBlogModal(blogId) {
    const article = blogArticles.find(function(a) { return a.id === parseInt(blogId, 10); });
    if (!article) return;

    const modal = document.getElementById('blog-reader-modal');
    const container = document.getElementById('blog-modal-dynamic-content');
    if (!modal || !container) return;

    container.innerHTML = [
      '<div class="flex flex-wrap items-center gap-3 mb-4">',
      '  <span class="text-[11px] font-bold px-3 py-1 rounded-full border ' + article.categoryClass + '">' + article.category + '</span>',
      '  <span class="text-xs text-slate-400 flex items-center gap-1"><i data-lucide="clock" class="w-3.5 h-3.5 text-brand-neonCyan"></i> ' + article.readTime + '</span>',
      '  <span class="text-xs text-slate-500">•</span>',
      '  <span class="text-xs text-slate-400">' + article.date + '</span>',
      '</div>',
      '<h2 class="font-syne font-black text-2xl sm:text-4xl text-white tracking-tight uppercase mb-6 leading-snug">' + article.title + '</h2>',
      '<div class="flex items-center justify-between pb-6 mb-6 border-b border-brand-border/60">',
      '  <div class="flex items-center gap-3">',
      '    <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-neonPink to-brand-neonPurple p-[1.5px] flex items-center justify-center">',
      '      <div class="w-full h-full bg-brand-black rounded-full flex items-center justify-center font-syne font-bold text-xs text-white">' + article.avatar + '</div>',
      '    </div>',
      '    <div>',
      '      <div class="font-bold text-sm text-white">' + article.author + '</div>',
      '      <div class="text-[11px] text-brand-neonCyan font-medium">' + article.role + ' • To Night</div>',
      '    </div>',
      '  </div>',
      '  <a href="https://wa.me/?text=' + encodeURIComponent('Check out this nightlife guide from To Night: ' + article.title + ' - https://wa.me/916394775434') + '" target="_blank" rel="noopener" class="px-3.5 py-2 rounded-xl bg-brand-darker border border-brand-border hover:border-brand-neonAcid text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all">',
      '    <i data-lucide="share-2" class="w-3.5 h-3.5 text-brand-neonAcid"></i><span class="hidden sm:inline">Share</span>',
      '  </a>',
      '</div>',
      '<div class="relative h-64 sm:h-96 rounded-2xl overflow-hidden mb-8 border border-brand-border">',
      '  <img src="' + article.image + '" alt="' + article.title + '" class="w-full h-full object-cover">',
      '  <div class="absolute inset-0 bg-gradient-to-t from-brand-card via-transparent to-transparent"></div>',
      '</div>',
      '<div class="prose prose-invert max-w-none text-slate-300 font-jakarta text-sm sm:text-base leading-relaxed">' + article.content + '</div>',
      '<div class="mt-12 pt-6 border-t border-brand-border flex items-center justify-between">',
      '  <button id="modal-prev-blog" class="px-4 py-2.5 rounded-xl bg-brand-darker border border-brand-border text-xs font-bold text-slate-300 hover:text-white flex items-center gap-2 transition-all"><i data-lucide="arrow-left" class="w-4 h-4"></i> Prev Article</button>',
      '  <button id="modal-next-blog" class="px-4 py-2.5 rounded-xl bg-brand-darker border border-brand-border text-xs font-bold text-slate-300 hover:text-white flex items-center gap-2 transition-all">Next Article <i data-lucide="arrow-right" class="w-4 h-4"></i></button>',
      '</div>'
    ].join('');

    if (window.lucide) {
      lucide.createIcons();
    }

    const prevBtn = document.getElementById('modal-prev-blog');
    const nextBtn = document.getElementById('modal-next-blog');
    if (prevBtn) {
      prevBtn.addEventListener('click', function() {
        const prevId = article.id > 1 ? article.id - 1 : blogArticles.length;
        openBlogModal(prevId);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        const nextId = article.id < blogArticles.length ? article.id + 1 : 1;
        openBlogModal(nextId);
      });
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    const scrollContainer = modal.querySelector('.overflow-y-auto');
    if (scrollContainer) scrollContainer.scrollTop = 0;
  }

  function closeBlogModal() {
    const modal = document.getElementById('blog-reader-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = 'auto';
    }
  }

  // Attach event listeners to all blog cards and buttons
  document.querySelectorAll('.open-blog-btn, .blog-card-clickable').forEach(function(el) {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      const blogId = el.getAttribute('data-blog-id');
      if (blogId) openBlogModal(blogId);
    });
  });

  const closeBlogModalBtn = document.getElementById('close-blog-modal');
  if (closeBlogModalBtn) {
    closeBlogModalBtn.addEventListener('click', closeBlogModal);
  }

  const blogModal = document.getElementById('blog-reader-modal');
  if (blogModal) {
    blogModal.addEventListener('click', function(e) {
      if (e.target === blogModal) {
        closeBlogModal();
      }
    });
  }

  // Escape key to close modal
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeBlogModal();
    }
  });

  // Blog Category Filtering
  const blogCategoryBtns = document.querySelectorAll('.blog-filter-btn');
  const blogCards = document.querySelectorAll('.blog-card-item');

  blogCategoryBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      blogCategoryBtns.forEach(function(b) {
        b.classList.remove('active', 'border-brand-neonCyan', 'bg-brand-neonCyan/20', 'text-white');
        b.classList.add('border-brand-border', 'bg-brand-darker', 'text-slate-400');
      });

      btn.classList.add('active', 'border-brand-neonCyan', 'bg-brand-neonCyan/20', 'text-white');
      btn.classList.remove('border-brand-border', 'bg-brand-darker', 'text-slate-400');

      const filter = btn.getAttribute('data-filter-category');

      blogCards.forEach(function(card) {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
});
