  let currentLang = localStorage.getItem('zali-lang') || 'fr';

  // ===== PROJECTS DATA (categories -> projects -> full detail) =====
  const projectsDB = {
    taniketsa: {
      cat: "webdesign", date: "Juillet 2025", dateEn: "July 2025",
      image: "images/web/taninketsa hehe.png", gallery: ["images/web/TANINKETSA B.png", "images/web/TANINKETSA.png","images/web/TANINKETSA2.png"],
      title: "Taniketsa", titleEn: "Taniketsa",
      subtitle: "Application numérique — navigation intuitive", subtitleEn: "Digital app — intuitive navigation",
      description: "Conception UX/UI complète d'une application numérique pensée pour rester simple à utiliser malgré un contenu dense. Le projet couvre le parcours utilisateur, le wireframing, puis un prototype haute fidélité sur Figma, testé et validé avec l'équipe avant la phase de développement.",
      descriptionEn: "Complete UX/UI design for a digital app built to stay simple to use despite dense content. The project covers the user flow, wireframing, and a high-fidelity Figma prototype, tested and validated with the team before development.",
      stats: [
        { value: "1", label: "prototype haute-fidélité livré", labelEn: "high-fidelity prototype delivered" },
        { value: "3 mois", value_en: "3 months", label: "de conception", labelEn: "of design work" },
        { value: "100%", label: "validé par l'équipe", labelEn: "validated by the team" }
      ],
      problem: "L'application devait présenter un contenu dense et varié sans perdre l'utilisateur ni complexifier la navigation.",
      problemEn: "The app needed to present dense, varied content without losing the user or overcomplicating navigation.",
      solution: "Prototypage complet du parcours utilisateur sur Figma, tests d'arborescence et simplification des flux clés pour une navigation fluide.",
      solutionEn: "Full user-flow prototyping in Figma, tree testing, and simplification of key flows for smooth navigation.",
      tools: ["Figma", "Prototypage", "UX Research"], toolsEn: ["Figma", "Prototyping", "UX Research"]
    },
    sprayinfo: {
      cat: "webdesign", date: "Juin 2025", dateEn: "June 2025",
      image: "images/web/spray hehe.png ", gallery: ["images/web/spray_Info/si (2).png","images/web/spray_Info/si (3).png","images/web/spray_Info/si (4).png",],
      title: "Spray_Info", titleEn: "Spray_Info",
      subtitle: "Refonte de site vitrine", subtitleEn: "Showcase website redesign",
      description: "Refonte complète du prototype du site vitrine de Spray_Info, sans interrompre l'activité commerciale en cours. Le projet couvre le wireframing, la maquette haute fidélité et l'accompagnement du développement.",
      descriptionEn: "Complete redesign of Spray_Info's showcase site prototype, without interrupting ongoing business activity. The project covers wireframing, the high-fidelity mockup, and supporting the development phase.",
      stats: [
        { value: "1", label: "prototype haute-fidélité", labelEn: "high-fidelity prototype" },
        { value: "2 mois", label: "de production", labelEn: "of production" },
        { value: "100%", label: "repris en développement", labelEn: "carried into development" }
      ],
      problem: "Le site vitrine existant était vieillissant et ne reflétait plus l'activité réelle de l'entreprise, sans pouvoir être interrompu.",
      problemEn: "The existing showcase site was outdated and no longer reflected the company's real activity, and couldn't be taken offline.",
      solution: "Réalisation d'un prototype haute fidélité complet, présenté et itéré avec les retours du client avant transmission à l'équipe de développement.",
      solutionEn: "Built a complete high-fidelity prototype, presented and refined with client feedback before handoff to the development team.",
      tools: ["Figma", "HTML/CSS", "Refonte UI"], toolsEn: ["Figma", "HTML/CSS", "UI Redesign"]
    },
    akata: {
      cat: "logofolio", date: "Juin 2024 – Fév. 2025", dateEn: "Jun. 2024 – Feb. 2025",
      image: "images/logos/tantsah/TANTSAHA (3).png", gallery: ["images/logos/tantsah/TANTSAHA (5).png", "images/logos/tantsah/TANTSAHA (2).png", "images/logos/tantsah/TANTSAHA (4).png"],
      title: "Tantsah", titleEn: "Tantsah",
      subtitle: "Stratégie de marque & contenu", subtitleEn: "Brand & content strategy",
      description: "Pilotage de la stratégie de communication digitale d'Akata Goavana sur trois réseaux à la fois, avec une ligne éditoriale bilingue cohérente et un calendrier de contenu structuré.",
      descriptionEn: "Led Akata Goavana's digital communication strategy across three platforms at once, with a consistent bilingual editorial voice and a structured content calendar.",
      stats: [
        { value: "×65", label: "d'engagement en 1 an", labelEn: "engagement growth in 1 year" },
        { value: "8 mois", label: "de mission", labelEn: "on the mission" },
        { value: "3", label: "réseaux pilotés", labelEn: "platforms managed" }
      ],
      problem: "La marque avait une présence digitale quasi inexistante sur trois réseaux à la fois, sans ligne éditoriale cohérente.",
      problemEn: "The brand had a near-nonexistent digital presence across three platforms at once, with no coherent editorial voice.",
      solution: "Stratégie de contenu bilingue, calendrier éditorial structuré et création de visuels de campagne cohérents avec l'identité de marque.",
      solutionEn: "Bilingual content strategy, structured editorial calendar, and campaign visuals aligned with the brand identity.",
      tools: ["Photoshop", "Copywriting", "Calendrier éditorial"], toolsEn: ["Photoshop", "Copywriting", "Content calendar"]
    },
    logofolio2: { cat: "logofolio", date: "Juin 2024 – Fév. 2025", dateEn: "Jun. 2024 – Feb. 2025",
      image: "images/logos/tantsah/TANTSAHA (3).png", gallery: ["images/1.jpg", "images/1.jpg", "images/1.jpg"],
      title: "EMITAN", titleEn: "EMITAN",
      subtitle: "Stratégie de marque & contenu", subtitleEn: "Brand & content strategy",
      description: "Pilotage de la stratégie de communication digitale d'Akata Goavana sur trois réseaux à la fois, avec une ligne éditoriale bilingue cohérente et un calendrier de contenu structuré.",
      descriptionEn: "Led Akata Goavana's digital communication strategy across three platforms at once, with a consistent bilingual editorial voice and a structured content calendar.",
      stats: [
        { value: "×65", label: "d'engagement en 1 an", labelEn: "engagement growth in 1 year" },
        { value: "8 mois", label: "de mission", labelEn: "on the mission" },
        { value: "3", label: "réseaux pilotés", labelEn: "platforms managed" }
      ],
      problem: "La marque avait une présence digitale quasi inexistante sur trois réseaux à la fois, sans ligne éditoriale cohérente.",
      problemEn: "The brand had a near-nonexistent digital presence across three platforms at once, with no coherent editorial voice.",
      solution: "Stratégie de contenu bilingue, calendrier éditorial structuré et création de visuels de campagne cohérents avec l'identité de marque.",
      solutionEn: "Bilingual content strategy, structured editorial calendar, and campaign visuals aligned with the brand identity.",
      tools: ["Photoshop", "Copywriting", "Calendrier éditorial"], toolsEn: ["Photoshop", "Copywriting", "Content calendar"]
    },
   flyers1: { cat: "flyers", date: "Juin 2024 – Fév. 2025", dateEn: "Jun. 2024 – Feb. 2025",
      image: "images/graphic/flyers/flyer (4).jpg", gallery: ["images/graphic/flyers/flyer (1).jpg", "images/graphic/flyers/flyer (3).jpg","images/graphic/flyers/flyer (3).png", "images/graphic/flyers/flyer (4).jpg","images/graphic/flyers/flyer (5).jpg", "images/graphic/flyers/flyer (6).jpg" ],
      title: "visuels", titleEn: "visuals",
      subtitle: "Stratégie de marque & contenu", subtitleEn: "Brand & content strategy",
      description: "Pilotage de la stratégie de communication digitale d'Akata Goavana sur trois réseaux à la fois, avec une ligne éditoriale bilingue cohérente et un calendrier de contenu structuré.",
      descriptionEn: "Led Akata Goavana's digital communication strategy across three platforms at once, with a consistent bilingual editorial voice and a structured content calendar.",
      stats: [
        { value: "×65", label: "d'engagement en 1 an", labelEn: "engagement growth in 1 year" },
        { value: "8 mois", label: "de mission", labelEn: "on the mission" },
        { value: "3", label: "réseaux pilotés", labelEn: "platforms managed" }
      ],
      problem: "La marque avait une présence digitale quasi inexistante sur trois réseaux à la fois, sans ligne éditoriale cohérente.",
      problemEn: "The brand had a near-nonexistent digital presence across three platforms at once, with no coherent editorial voice.",
      solution: "Stratégie de contenu bilingue, calendrier éditorial structuré et création de visuels de campagne cohérents avec l'identité de marque.",
      solutionEn: "Bilingual content strategy, structured editorial calendar, and campaign visuals aligned with the brand identity.",
      tools: ["Photoshop", "Copywriting", "Calendrier éditorial"], toolsEn: ["Photoshop", "Copywriting", "Content calendar"]
    },
    flyers2: {cat: "flyers", date: "Juin 2024 – Fév. 2025", dateEn: "Jun. 2024 – Feb. 2025",
      image: "images/1.jpg", gallery: ["images/1.jpg", "images/1.jpg", "images/1.jpg"],
      title: "packaging", titleEn: "packaging",
      subtitle: "Stratégie de marque & contenu", subtitleEn: "Brand & content strategy",
      description: "Pilotage de la stratégie de communication digitale d'Akata Goavana sur trois réseaux à la fois, avec une ligne éditoriale bilingue cohérente et un calendrier de contenu structuré.",
      descriptionEn: "Led Akata Goavana's digital communication strategy across three platforms at once, with a consistent bilingual editorial voice and a structured content calendar.",
      stats: [
        { value: "×65", label: "d'engagement en 1 an", labelEn: "engagement growth in 1 year" },
        { value: "8 mois", label: "de mission", labelEn: "on the mission" },
        { value: "3", label: "réseaux pilotés", labelEn: "platforms managed" }
      ],
      problem: "La marque avait une présence digitale quasi inexistante sur trois réseaux à la fois, sans ligne éditoriale cohérente.",
      problemEn: "The brand had a near-nonexistent digital presence across three platforms at once, with no coherent editorial voice.",
      solution: "Stratégie de contenu bilingue, calendrier éditorial structuré et création de visuels de campagne cohérents avec l'identité de marque.",
      solutionEn: "Bilingual content strategy, structured editorial calendar, and campaign visuals aligned with the brand identity.",
      tools: ["Photoshop", "Copywriting", "Calendrier éditorial"], toolsEn: ["Photoshop", "Copywriting", "Content calendar"] },
    threed1: {cat: "3d", date: "Juin 2024 – Fév. 2025", dateEn: "Jun. 2024 – Feb. 2025",
      image: "images/3D/total.png", gallery: ["images/1.jpg", "images/1.jpg", "images/1.jpg"],
      title: "Akata Goavana", titleEn: "Akata Goavana",
      subtitle: "Stratégie de marque & contenu", subtitleEn: "Brand & content strategy",
      description: "Pilotage de la stratégie de communication digitale d'Akata Goavana sur trois réseaux à la fois, avec une ligne éditoriale bilingue cohérente et un calendrier de contenu structuré.",
      descriptionEn: "Led Akata Goavana's digital communication strategy across three platforms at once, with a consistent bilingual editorial voice and a structured content calendar.",
      stats: [
        { value: "×65", label: "d'engagement en 1 an", labelEn: "engagement growth in 1 year" },
        { value: "8 mois", label: "de mission", labelEn: "on the mission" },
        { value: "3", label: "réseaux pilotés", labelEn: "platforms managed" }
      ],
      problem: "La marque avait une présence digitale quasi inexistante sur trois réseaux à la fois, sans ligne éditoriale cohérente.",
      problemEn: "The brand had a near-nonexistent digital presence across three platforms at once, with no coherent editorial voice.",
      solution: "Stratégie de contenu bilingue, calendrier éditorial structuré et création de visuels de campagne cohérents avec l'identité de marque.",
      solutionEn: "Bilingual content strategy, structured editorial calendar, and campaign visuals aligned with the brand identity.",
      tools: ["Photoshop", "Copywriting", "Calendrier éditorial"], toolsEn: ["Photoshop", "Copywriting", "Content calendar"] },
    threed2: {cat: "3d", date: "Juin 2024 – Fév. 2025", dateEn: "Jun. 2024 – Feb. 2025",
      image: "images/1.jpg", gallery: ["images/1.jpg", "images/1.jpg", "images/1.jpg"],
      title: "Akata Goavana", titleEn: "Akata Goavana",
      subtitle: "Stratégie de marque & contenu", subtitleEn: "Brand & content strategy",
      description: "Pilotage de la stratégie de communication digitale d'Akata Goavana sur trois réseaux à la fois, avec une ligne éditoriale bilingue cohérente et un calendrier de contenu structuré.",
      descriptionEn: "Led Akata Goavana's digital communication strategy across three platforms at once, with a consistent bilingual editorial voice and a structured content calendar.",
      stats: [
        { value: "×65", label: "d'engagement en 1 an", labelEn: "engagement growth in 1 year" },
        { value: "8 mois", label: "de mission", labelEn: "on the mission" },
        { value: "3", label: "réseaux pilotés", labelEn: "platforms managed" }
      ],
      problem: "La marque avait une présence digitale quasi inexistante sur trois réseaux à la fois, sans ligne éditoriale cohérente.",
      problemEn: "The brand had a near-nonexistent digital presence across three platforms at once, with no coherent editorial voice.",
      solution: "Stratégie de contenu bilingue, calendrier éditorial structuré et création de visuels de campagne cohérents avec l'identité de marque.",
      solutionEn: "Bilingual content strategy, structured editorial calendar, and campaign visuals aligned with the brand identity.",
      tools: ["Photoshop", "Copywriting", "Calendrier éditorial"], toolsEn: ["Photoshop", "Copywriting", "Content calendar"] }
  };
  const projectOrder = ["taniketsa","sprayinfo","akata","logofolio2","flyers1","flyers2","threed1","threed2"];

  const categoriesDB = {
    webdesign: {
      image: "images/logos/tantsah/TANTSAHA (3).png",
      label: "Web Design", labelEn: "Web Design",
      tagline: "Sites, applications et prototypes interactifs.", taglineEn: "Websites, apps, and interactive prototypes.",
      projects: ["taniketsa", "sprayinfo"]
    },
    logofolio: {
      label: "Logofolio", labelEn: "Logofolio",
      tagline: "Identités de marque et systèmes visuels.", taglineEn: "Brand identities and visual systems.",
      projects: ["akata", "logofolio2"]
    },
    flyers: {
      label: "Flyers", labelEn: "Flyers",
      tagline: "Supports print et communication visuelle.", taglineEn: "Print materials and visual communication.",
      projects: ["flyers1", "flyers2"]
    },
    "3d": {
      label: "3D", labelEn: "3D",
      tagline: "Modélisation et rendu avec Blender.", taglineEn: "Modeling and rendering with Blender.",
      projects: ["threed1", "threed2"]
    }
  };
  const categoryOrder = ["webdesign", "logofolio", "flyers", "3d"];

  function placeholderMediaHTML(){
    return `<div class="placeholder-mark"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg><span>${currentLangText('Visuel à ajouter','Visual coming soon')}</span></div>`;
  }

  // Si "path" est renseigné (ex: "images/taniketsa.jpg"), affiche la vraie image.
  // Sinon, affiche le placeholder "Visuel à ajouter".
  function mediaHTML(path, altText){
    if (path){
      return `<img src="${path}" alt="${altText || ''}" style="width:100%;height:100%;object-fit:cover;">`;
    }
    return placeholderMediaHTML();
  }

  function currentLangText(fr, en){ return currentLang === 'en' ? en : fr; }

  function attachCardEffects(root){
    root.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  function renderCategories(){
    const grid = document.getElementById('categoryGrid');
    grid.innerHTML = categoryOrder.map(key => {
      const c = categoriesDB[key];
      const count = c.projects.length;
      const coverKey = c.projects.find(pk => projectsDB[pk].image);
      const coverImg = coverKey ? projectsDB[coverKey].image : null;
      return `<div class="category-card tilt-card" data-cat-key="${key}">
        <div class="cat-media">${mediaHTML(coverImg, currentLangText(c.label, c.labelEn))}</div>
        <div class="cat-body">
          <div>
            <h3>${currentLangText(c.label, c.labelEn)}</h3>
            <div class="cat-count">${count} ${currentLangText('projets','projects')}</div>
          </div>
          <span class="cat-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg></span>
        </div>
      </div>`;
    }).join('');
    grid.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => showCategory(card.dataset.catKey));
    });
    attachCardEffects(grid);
  }

  function projectCardHTML(key){
    const p = projectsDB[key];
    if (p.placeholder){
      return `<div class="project-card project-card-empty tilt-card">
        <div class="project-media">
          <span class="project-badge">${currentLangText(categoriesDB[p.cat].label, categoriesDB[p.cat].labelEn)}</span>
          ${mediaHTML(p.image, 'Projet à ajouter')}
        </div>
        <div class="project-body">
          <span class="project-date">${currentLangText('À venir','Coming soon')}</span>
          <h3>${currentLangText('Projet à ajouter','Project to be added')}</h3>
          <p>${currentLangText('Cette réalisation sera ajoutée prochainement.','This piece will be added soon.')}</p>
        </div>
      </div>`;
    }
    return `<div class="project-card tilt-card" data-proj-key="${key}">
      <div class="project-media">
        <span class="project-badge">${currentLangText(categoriesDB[p.cat].label, categoriesDB[p.cat].labelEn)}</span>
        ${mediaHTML(p.image, currentLangText(p.title, p.titleEn))}
        <span class="project-arrow-btn" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg></span>
      </div>
      <div class="project-body">
        <span class="project-date">${currentLangText(p.date, p.dateEn)}</span>
        <h3>${currentLangText(p.title, p.titleEn)}</h3>
        <p>${currentLangText(p.subtitle, p.subtitleEn)}</p>
      </div>
    </div>`;
  }

  let currentCategoryKey = null;
  function showCategory(catKey){
    currentCategoryKey = catKey;
    const c = categoriesDB[catKey];
    document.getElementById('catDetailBadge').textContent = currentLangText(c.label, c.labelEn);
    document.getElementById('catDetailTitle').textContent = currentLangText(c.label, c.labelEn);
    document.getElementById('catDetailTagline').textContent = currentLangText(c.tagline, c.taglineEn);
    const grid = document.getElementById('categoryProjectGrid');
    grid.innerHTML = c.projects.map(projectCardHTML).join('');
    grid.querySelectorAll('[data-proj-key]').forEach(card => {
      card.addEventListener('click', () => showProject(card.dataset.projKey));
    });
    attachCardEffects(grid);
    switchWorkView('viewCategoryDetail');
  }

  let currentProjectKey = null;
  function showProject(key){
    currentProjectKey = key;
    const p = projectsDB[key];
    const catLabel = currentLangText(categoriesDB[p.cat].label, categoriesDB[p.cat].labelEn);
    document.getElementById('backToCategoryLabel').textContent = catLabel;
    document.getElementById('pdDate').textContent = currentLangText(p.date, p.dateEn);
    document.getElementById('pdCat').textContent = catLabel;
    document.getElementById('pdTitle').textContent = currentLangText(p.title, p.titleEn);
    document.getElementById('pdSubtitle').textContent = currentLangText(p.subtitle, p.subtitleEn);
    document.getElementById('pdDescription').textContent = currentLangText(p.description, p.descriptionEn);
    document.getElementById('pdProblem').textContent = currentLangText(p.problem, p.problemEn);
    document.getElementById('pdSolution').textContent = currentLangText(p.solution, p.solutionEn);
    document.getElementById('pdStatsWrap').innerHTML = `<h4 data-fr="Résultats obtenus" data-en="Results achieved">${currentLangText('Résultats obtenus','Results achieved')}</h4><div id="pdStats">` +
      p.stats.map(s => `<div class="pd-stat-row"><span class="pd-stat-value">${s.value}</span><span class="pd-stat-label">${currentLangText(s.label, s.labelEn)}</span></div>`).join('') +
      `</div>`;

    // image hero + galerie (utilise p.image / p.gallery si renseignés, sinon placeholder)
    document.getElementById('pdHero').innerHTML = mediaHTML(p.image, currentLangText(p.title, p.titleEn));
    document.getElementById('pdGalleryMain').innerHTML = mediaHTML(p.gallery && p.gallery[0], currentLangText(p.title, p.titleEn));
    document.getElementById('pdGalleryThumb1').innerHTML = mediaHTML(p.gallery && p.gallery[1], '');
    document.getElementById('pdGalleryThumb2').innerHTML = mediaHTML(p.gallery && p.gallery[2], '');

    const idx = projectOrder.indexOf(key);
    const nextKey = projectOrder[(idx + 1) % projectOrder.length];
    const nextP = projectsDB[nextKey];
    document.getElementById('pdNextTitle').textContent = nextP.placeholder
      ? currentLangText('Projet à ajouter','Project to be added')
      : currentLangText(nextP.title, nextP.titleEn);
    document.getElementById('pdNext').onclick = () => showProject(nextKey);

    switchWorkView('viewProjectDetail');
  }

  function switchWorkView(viewId){
    document.querySelectorAll('.work-view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    document.getElementById('work').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.getElementById('backToCategories').addEventListener('click', () => switchWorkView('viewCategories'));
  document.getElementById('backToCategory').addEventListener('click', () => {
    if (currentCategoryKey) showCategory(currentCategoryKey);
    else switchWorkView('viewCategories');
  });

  renderCategories();

  function refreshCurrentWorkView(){
    renderCategories();
    if (currentProjectKey){ showProject(currentProjectKey); }
    else if (currentCategoryKey){ showCategory(currentCategoryKey); }
  }

