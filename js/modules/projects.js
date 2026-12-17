(function defineProjectRenderer(global) {
  'use strict';

  const categories = Object.freeze([
    { id: 'all', label: { vi: 'Tất cả', en: 'All' } },
    { id: 'speech-nlp', label: { vi: 'Speech & NLP', en: 'Speech & NLP' } },
    { id: 'rag-ai-app', label: { vi: 'RAG & Local AI', en: 'RAG & Local AI' } },
    { id: 'machine-learning', label: { vi: 'Học máy & Fairness', en: 'ML & Fairness' } },
    { id: 'full-stack', label: { vi: 'Web & Full-stack', en: 'Web & Full-stack' } },
    { id: 'devops-labs', label: { vi: 'DevOps & CI/CD', en: 'DevOps & CI/CD' } }
  ]);

  const categoryLabels = Object.freeze({
    'speech-nlp': { vi: 'Speech & NLP', en: 'Speech & NLP' },
    'rag-ai-app': { vi: 'RAG & Local AI', en: 'RAG & Local AI' },
    'machine-learning': { vi: 'Học máy & Fairness', en: 'ML & Fairness' },
    'full-stack': { vi: 'Web & Full-stack', en: 'Web & Full-stack' },
    'devops-labs': { vi: 'DevOps & CI/CD', en: 'DevOps & CI/CD' }
  });

  const statusLabels = Object.freeze({
    research: { vi: 'Speech AI', en: 'Speech AI' },
    prototype: { vi: 'RAG & Web App', en: 'RAG & Web App' },
    completed: { vi: 'Web PWA & Local AI', en: 'Web PWA & Local AI' },
    nda: { vi: 'Dự án thực tập (NDA)', en: 'Internship (NDA)' },
    'case-study': { vi: 'ML Fairness', en: 'ML Fairness' },
    academic: { vi: 'Dự án nghiên cứu', en: 'Study Project' },
    client: { vi: 'Sản phẩm web', en: 'Client Website' },
    lab: { vi: 'CI/CD Lab', en: 'CI/CD Lab' }
  });

  const uiStrings = Object.freeze({
    vi: {
      viewRepo: 'Xem mã nguồn',
      openDemo: 'Mở demo',
      newTab: ' (mở trong tab mới)',
      empty: 'Chưa có dự án nào trong nhóm này.',
      problemPrefix: 'Cách làm: ',
      archiveAria: (count) => `Kho dự án, ${count} kết quả`,
      stackAria: (title) => `Công nghệ của ${title}`
    },
    en: {
      viewRepo: 'View source',
      openDemo: 'Live demo',
      newTab: ' (opens in a new tab)',
      empty: 'No projects in this category yet.',
      problemPrefix: 'How I built it: ',
      archiveAria: (count) => `Project archive, ${count} results`,
      stackAria: (title) => `Technology stack for ${title}`
    }
  });

  const categoryIcons = Object.freeze({
    'speech-nlp': 'fas fa-wave-square',
    'rag-ai-app': 'fas fa-diagram-project',
    'machine-learning': 'fas fa-chart-line',
    'full-stack': 'fas fa-globe',
    'devops-labs': 'fas fa-box'
  });

  let activeCategory = 'all';

  function getLang() {
    return global.PortfolioI18n?.getLanguage?.() === 'en' ? 'en' : 'vi';
  }

  function pickText(field, lang) {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field.vi || '';
  }

  function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function createExternalLink(url, label, newTabText, className) {
    const link = createElement('a', className, label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const screenReaderText = createElement('span', 'visually-hidden', newTabText);
    link.append(screenReaderText);
    return link;
  }

  function createProjectCard(project, isFeatured, lang) {
    const copy = uiStrings[lang] || uiStrings.vi;
    const titleText = pickText(project.title, lang);
    const summaryText = pickText(project.summary, lang);
    const problemText = pickText(project.problem, lang);
    const badgeText = project.badge ? pickText(project.badge, lang) : pickText(statusLabels[project.status], lang);

    const card = createElement('article', `project-card${isFeatured ? ' project-card--featured' : ''}`);
    card.id = `${isFeatured ? 'featured' : 'archive'}-${project.id}`;
    card.setAttribute('role', 'listitem');
    card.dataset.projectId = project.id;
    card.dataset.category = project.category;

    const body = createElement('div', 'project-card__body');
    const meta = createElement('div', 'project-card__meta');
    const visual = createElement('span', 'project-card__icon');
    visual.setAttribute('aria-hidden', 'true');
    const icon = createElement('i', categoryIcons[project.category] || 'fas fa-code');
    icon.setAttribute('aria-hidden', 'true');
    visual.append(icon);
    meta.append(visual);
    meta.append(createElement('span', 'project-card__category', pickText(categoryLabels[project.category], lang)));
    meta.append(createElement('span', `project-card__status project-card__status--${project.status}`, badgeText));

    const title = createElement('h3', 'project-card__title', titleText);
    const summary = createElement('p', 'project-card__desc', summaryText);

    const stack = createElement('ul', 'project-card__tags');
    stack.setAttribute('aria-label', copy.stackAria(titleText));
    if (Array.isArray(project.stack) && project.stack.length) {
      project.stack.slice(0, isFeatured ? 6 : 4).forEach((technology) => {
        stack.append(createElement('li', 'project-tag', technology));
      });
    }

    if (isFeatured) {
      const architecture = createElement('p', 'project-card__arch');
      const archLabel = createElement('strong', null, copy.problemPrefix);
      architecture.append(archLabel, problemText);

      const metricData = project.metric?.[lang] || project.metric?.vi;
      const evidence = createElement('div', 'project-card__evidence');
      if (metricData) {
        const metricHighlight = createElement('strong', 'project-card__metric-value', metricData.label);
        const metricContext = createElement('span', 'project-card__metric-context', metricData.context);
        evidence.append(metricHighlight, metricContext);
      }

      body.append(meta, title, summary, architecture, evidence, stack);
    } else {
      body.append(meta, title, summary, stack);
    }

    const footer = createElement('footer', 'project-card__footer');
    if (project.repository) {
      footer.append(createExternalLink(project.repository, copy.viewRepo, copy.newTab, 'project-card__link'));
      if (project.demo) {
        footer.append(createExternalLink(project.demo, copy.openDemo, copy.newTab, 'project-card__link'));
      }
    } else {
      const footerBadgeLabel = pickText(project.caseBadge, lang) || badgeText;
      footer.append(createElement('span', 'project-card__footer-badge', footerBadgeLabel));
    }

    card.append(body, footer);
    return card;
  }

  function renderProjectList(host, projects, options = {}) {
    const lang = options.lang || getLang();
    const copy = uiStrings[lang] || uiStrings.vi;
    const fragment = document.createDocumentFragment();

    if (!projects.length) {
      const emptyState = createElement('p', 'project-empty', copy.empty);
      emptyState.setAttribute('role', 'status');
      fragment.append(emptyState);
    } else {
      projects.forEach((project) => {
        const card = createProjectCard(project, options.featured === true, lang);
        if (options.immediateReveal) {
          card.classList.add('is-revealed');
        }
        fragment.append(card);
      });
    }

    host.replaceChildren(fragment);
  }

  function renderAll({ immediateReveal = false } = {}) {
    const projects = Array.isArray(global.PORTFOLIO_PROJECTS) ? global.PORTFOLIO_PROJECTS : [];
    const featuredHost = document.getElementById('selectedWork');
    const filterHost = document.getElementById('projectFilters');
    const archiveHost = document.getElementById('projectArchive');
    if (!featuredHost || !filterHost || !archiveHost) return;

    const lang = getLang();
    const copy = uiStrings[lang] || uiStrings.vi;

    const featuredProjects = projects.filter((project) => project.featured).slice(0, 5);
    renderProjectList(featuredHost, featuredProjects, { featured: true, lang, immediateReveal });

    const filterFragment = document.createDocumentFragment();
    categories.forEach((category) => {
      const count = category.id === 'all'
        ? projects.length
        : projects.filter((project) => project.category === category.id).length;
      const button = createElement('button', 'project-filter__button', `${pickText(category.label, lang)} (${count})`);
      button.type = 'button';
      button.dataset.category = category.id;
      button.setAttribute('aria-pressed', String(category.id === activeCategory));
      filterFragment.append(button);
    });
    filterHost.replaceChildren(filterFragment);

    const visibleProjects = activeCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

    renderProjectList(archiveHost, visibleProjects, { featured: false, lang, immediateReveal });
    archiveHost.setAttribute('aria-label', copy.archiveAria(visibleProjects.length));
  }

  function init() {
    const filterHost = document.getElementById('projectFilters');
    if (!filterHost || filterHost.dataset.projectFiltersInitialized === 'true') return;
    filterHost.dataset.projectFiltersInitialized = 'true';

    filterHost.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-category]');
      if (!button || !filterHost.contains(button)) return;
      activeCategory = button.dataset.category;
      renderAll({ immediateReveal: true });
    });

    global.PortfolioI18n?.onChange?.(() => {
      renderAll({ immediateReveal: true });
    });

    renderAll({ immediateReveal: false });
  }

  global.PortfolioProjects = Object.freeze({ init });
})(window);
