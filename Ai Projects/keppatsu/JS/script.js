  /* ── FV: Dot / Card interaction ↔ Scene switch ── */
  const scenes   = document.querySelectorAll('.fv-scene');
  const dots     = document.querySelectorAll('.fv-dot');
  const cards    = document.querySelectorAll('.fv-card-item');
  const total    = scenes.length;
  let   current  = 0;
  let   autoTimer = null;

  const copyTexts = [
    '揺らぎのある花のように、<br>ここに来るとホッとする場所。',
    '頭皮から全身へ、<br>深部まで届くファシアリリース。',
    '中四国初導入。<br>衝撃波が筋膜の奥までアプローチ。',
    '下半身のめぐりを整え、<br>内側からデトックス。',
    'その日の状態に合わせた、<br>あなただけの施術。'
  ];

  function goToScene(idx) {
    if (idx === current) return;
    current = idx;

    scenes.forEach((s, i) => s.classList.toggle('active', i === idx));
    dots.forEach((d, i)   => d.classList.toggle('active',  i === idx));
    cards.forEach((c, i)  => c.classList.toggle('active',  i === idx));

    // bg text is fixed, no swap needed

    // swap copy
    const copyEl = document.getElementById('fvCopyText');
    if (copyEl) {
      copyEl.style.opacity = '0';
      setTimeout(() => {
        copyEl.innerHTML = copyTexts[idx];
        copyEl.style.opacity = '1';
      }, 200);
    }
  }

  const copyEl = document.getElementById('fvCopyText');
  if (copyEl) copyEl.style.transition = 'opacity 0.4s ease';

  // Dot clicks
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearTimeout(autoTimer);
      goToScene(+dot.dataset.target);
      startAuto(5000);
    });
  });

  // Auto-rotate
  function startAuto(delay = 4500) {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(function tick() {
      goToScene((current + 1) % total);
      autoTimer = setTimeout(tick, 4500);
    }, delay);
  }
  startAuto(5000);

  /* ── Scroll reveal ── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

