
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('in');
      else e.target.classList.remove('in');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right, .reveal-rotate').forEach(el => io.observe(el));

  // photo silhouette -> real photo fade, triggered when photo is well into view
  const aboutPhotoWrap = document.getElementById('aboutPhotoWrap');
  if (aboutPhotoWrap){
    const photoIo = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) aboutPhotoWrap.classList.add('revealed');
        else aboutPhotoWrap.classList.remove('revealed');
      });
    }, { threshold: 0.55 });
    photoIo.observe(aboutPhotoWrap);
  }

  // skills orbit — click to reveal detail at center, pause on hover
  const skillsInfo = {
    figma:      { abbr:"Fi",  name:"Figma",         color:"#A259FF", level:80, desc:"Prototypage d'interfaces, design systems et collaboration en temps réel.", descEn:"Interface prototyping, design systems, and real-time collaboration." },
    photoshop:  { abbr:"Ps",  name:"Photoshop",     color:"#31A8FF", level:80, desc:"Retouche photo et création de visuels pour supports marketing.", descEn:"Photo retouching and visual creation for marketing materials." },
    html:       { abbr:"</>", name:"HTML / CSS",    color:"#2965F1", level:80, desc:"Intégration web fidèle aux maquettes, responsive et soignée.", descEn:"Pixel-perfect, responsive web integration from design mockups." },
    illustrator:{ abbr:"Ai",  name:"Illustrator",   color:"#FF9A00", level:70, desc:"Création de logos, icônes et illustrations vectorielles.", descEn:"Creating logos, icons, and vector illustrations." },
    indesign:   { abbr:"Id",  name:"InDesign",      color:"#FF3366", level:60, desc:"Mise en page de supports print et documents éditoriaux.", descEn:"Layout for print materials and editorial documents." },
    comm:       { abbr:"Cd",  name:"Communication Digitale", nameEn:"Digital Communication", color:"#2FA98C", level:80, desc:"Pilotage de contenu multi-plateforme, calendrier éditorial et stratégie d'engagement.", descEn:"Cross-platform content strategy, editorial calendar, and engagement strategy." },
    copywriting:{ abbr:"Cw",  name:"Copywriting",   color:"#D6556B", level:70, desc:"Rédaction persuasive orientée conversion, pour le web comme pour les réseaux sociaux.", descEn:"Conversion-focused persuasive writing, for web and social media." },
    wordpress:  { abbr:"Wp",  name:"WordPress",     color:"#21759B", level:70, desc:"Intégration et personnalisation de sites vitrines sous WordPress.", descEn:"Integration and customization of showcase sites on WordPress." },
    blender:    { abbr:"Bl",  name:"Blender",       color:"#F5792A", level:50, desc:"Modélisation et rendu 3D pour visuels de marque.", descEn:"3D modeling and rendering for brand visuals." },
    premiere:   { abbr:"Pr",  name:"Premiere Pro",  color:"#9999FF", level:50, desc:"Montage vidéo pour contenus de marque et réseaux sociaux.", descEn:"Video editing for brand content and social media." }
  };
  const orbitWrap = document.getElementById('orbitWrap');
  const orbitCenter = document.getElementById('orbitCenter');
  let lastSkillKey = 'figma';
  function selectSkillBadge(key, badgeEl){
    const s = skillsInfo[key];
    if(!s) return;
    lastSkillKey = key;
    document.querySelectorAll('.skill-badge').forEach(b => b.classList.remove('active'));
    if (badgeEl) badgeEl.classList.add('active');
    const en = currentLang === 'en';
    document.getElementById('centerIcon').textContent = s.abbr;
    document.getElementById('centerIcon').style.background = s.color;
    document.getElementById('orbitGlow').style.background = s.color;
    document.getElementById('centerName').textContent = en ? (s.nameEn || s.name) : s.name;
    document.getElementById('centerDesc').textContent = en ? s.descEn : s.desc;
    document.getElementById('centerLevel').textContent = s.level + '% — ' + (en ? 'Proficiency' : 'Maîtrise');
    orbitCenter.classList.remove('orbit-fade');
    void orbitCenter.offsetWidth;
    orbitCenter.classList.add('orbit-fade');
  }
  document.querySelectorAll('.skill-badge').forEach(badge => {
    badge.addEventListener('click', () => selectSkillBadge(badge.dataset.skill, badge));
    badge.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' ') selectSkillBadge(badge.dataset.skill, badge); });
  });
  if (orbitWrap){
    orbitWrap.addEventListener('mouseenter', () => orbitWrap.classList.add('paused'));
    orbitWrap.addEventListener('mouseleave', () => orbitWrap.classList.remove('paused'));
  }

  // tilt effect on cards (static hero/approach/contact cards)
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // magnetic buttons
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      btn.style.transform = `translate(${x * 10}px, ${y * 10 - 2}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  // ===== THEME TOGGLE =====
  const themeToggle = document.getElementById('themeToggle');
  const iconMoon = document.getElementById('themeIconMoon');
  const iconSun = document.getElementById('themeIconSun');
  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    iconMoon.style.display = theme === 'light' ? 'none' : 'block';
    iconSun.style.display = theme === 'light' ? 'block' : 'none';
    localStorage.setItem('zali-theme', theme);
  }
  applyTheme(localStorage.getItem('zali-theme') || 'dark');
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'light' ? 'dark' : 'light');
  });

  // ===== LANGUAGE TOGGLE =====
  const langToggle = document.getElementById('langToggle');
  function applyLang(lang){
    document.documentElement.setAttribute('lang', lang);
    langToggle.textContent = lang === 'fr' ? 'FR' : 'EN';
    document.querySelectorAll('[data-fr]').forEach(el => {
      const text = lang === 'fr' ? el.getAttribute('data-fr') : el.getAttribute('data-en');
      if (text !== null) el.textContent = text;
    });
    document.querySelectorAll('[data-fr-html]').forEach(el => {
      const html = lang === 'fr' ? el.getAttribute('data-fr-html') : el.getAttribute('data-en-html');
      if (html !== null) el.innerHTML = html;
    });
    localStorage.setItem('zali-lang', lang);
    currentLang = lang;
    refreshCurrentWorkView();
  }
  applyLang(currentLang);
  langToggle.addEventListener('click', () => applyLang(currentLang === 'fr' ? 'en' : 'fr'));
