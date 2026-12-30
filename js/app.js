(() => {
  'use strict';

  const data = window.JLI_DATA;
  if (!data) {
    throw new Error('Site content did not load.');
  }

  const translations = data.translations;
  const params = new URLSearchParams(window.location.search);
  let language = params.get('lang') === 'bn' ? 'bn' : 'en';
  if (params.get('lang') !== 'bn' && params.get('lang') !== 'en') {
    try {
      language = localStorage.getItem('jli-language') === 'bn' ? 'bn' : 'en';
    } catch {
      language = 'en';
    }
  }
  let activeCategory = 'all';
  let activeCourseCategory = 'all';

  const t = (key) => translations[language][key] || translations.en[key] || key;
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const icon = (name, classes = '') => `<i data-lucide="${escapeHTML(name)}" class="${classes}" aria-hidden="true"></i>`;
  const refreshIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  function renderPrinciples() {
    document.getElementById('principlesGrid').innerHTML = data.principles.map((item) => `
      <article class="principle-card">
        <span class="principle-icon">${icon(item.icon)}</span>
        <div><h3>${escapeHTML(t(item.title))}</h3><p>${escapeHTML(t(item.copy))}</p></div>
      </article>
    `).join('');
  }

  function renderFilters() {
    const filters = [
      {id: 'all', key: 'filterAll'},
      {id: 'practice', key: 'filterPractice'},
      {id: 'research', key: 'filterResearch'},
      {id: 'career', key: 'filterCareer'}
    ];
    const container = document.getElementById('focusFilters');
    container.setAttribute('aria-label', t('filterAria'));
    container.innerHTML = filters.map((item) => `
      <button class="filter-button" type="button" data-category="${item.id}" aria-pressed="${activeCategory === item.id}">
        ${escapeHTML(t(item.key))}
      </button>
    `).join('');
    container.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        activeCategory = button.dataset.category;
        renderFilters();
        renderFocusAreas();
      });
    });
  }

  function renderFocusAreas() {
    const areas = activeCategory === 'all'
      ? data.focusAreas
      : data.focusAreas.filter((area) => area.category === activeCategory);
    document.getElementById('focusGrid').innerHTML = areas.map((area) => `
      <article class="focus-card">
        <span class="focus-card-icon">${icon(area.icon)}</span>
        <h3>${escapeHTML(t(area.key))}</h3>
        <p>${escapeHTML(t(area.copy))}</p>
      </article>
    `).join('');
  }

  function renderCourseFilters() {
    const container = document.getElementById('courseFilters');
    container.setAttribute('aria-label', t('courseFilterAria'));
    const labels = language === 'bn'
      ? translations.bn.courseCategoryBn
      : translations.en.courseCategories;
    container.innerHTML = labels.map((label, index) => {
      const category = index === 0 ? 'all' : String(index);
      return `<button class="filter-button" type="button" data-course-category="${category}" aria-pressed="${activeCourseCategory === category}">${escapeHTML(label)}</button>`;
    }).join('');
    container.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        activeCourseCategory = button.dataset.courseCategory;
        renderCourseFilters();
        renderCourses();
      });
    });
  }

  function renderCourses() {
    const query = document.getElementById('courseSearch').value.trim().toLocaleLowerCase(language);
    const courses = data.courses.filter((course) => {
      const matchesCategory = activeCourseCategory === 'all' || String(course.category) === activeCourseCategory;
      const title = language === 'bn' ? course.bn : course.en;
      return matchesCategory && title.toLocaleLowerCase(language).includes(query);
    });
    document.getElementById('courseGrid').innerHTML = courses.map((course) => {
      const index = data.courses.indexOf(course);
      const title = language === 'bn' ? course.bn : course.en;
      const category = language === 'bn'
        ? translations.bn.courseCategoryBn[course.category]
        : translations.en.courseCategories[course.category];
      return `<article class="course-card"><span class="course-number">${String(index + 1).padStart(2, '0')}</span><p class="course-category">${escapeHTML(category)}</p><h3>${escapeHTML(title)}</h3><a href="#contact" data-course-id="${index}">${escapeHTML(t('courseContact'))}${icon('arrow-up-right')}</a></article>`;
    }).join('');
    document.getElementById('courseEmpty').hidden = courses.length > 0;
    document.getElementById('courseGrid').querySelectorAll('[data-course-id]').forEach((link) => {
      link.addEventListener('click', () => {
        document.querySelector('select[name="course"]').value = link.dataset.courseId;
        document.querySelector('select[name="subject"]').value = 'topicLearning';
        window.setTimeout(() => document.getElementById('contact').scrollIntoView(), 0);
      });
    });
  }

  function renderCourseOptions() {
    const select = document.querySelector('select[name="course"]');
    const selectedCourse = select.value;
    select.innerHTML = `<option value="">${escapeHTML(t('formCourseNone'))}</option>` + data.courses.map((course, index) => `
      <option value="${index}">${escapeHTML(language === 'bn' ? course.bn : course.en)}</option>
    `).join('');
    select.value = selectedCourse;
  }

  function renderServices() {
    document.getElementById('servicesGrid').innerHTML = data.services.map((service) => `
      <article class="service-card">
        <span class="service-number">${escapeHTML(service.number)} / JLI</span>
        <h3>${escapeHTML(t(service.title))}</h3>
        <p>${escapeHTML(t(service.copy))}</p>
        <details><summary>${escapeHTML(t('serviceDetails'))}</summary><p>${escapeHTML(t(service.detail))}</p></details>
        <a href="${escapeHTML(service.href)}">${escapeHTML(t('serviceExplore'))}${icon('arrow-up-right')}</a>
      </article>
    `).join('');
  }

  function renderValues() {
    document.getElementById('valuesGrid').innerHTML = data.values.map((item) => `
      <article class="value-card">
        <span class="value-icon">${icon(item.icon)}</span>
        <h3>${escapeHTML(t(item.title))}</h3>
        <p>${escapeHTML(t(item.copy))}</p>
      </article>
    `).join('');
  }

  function renderFaculty() {
    const founder = data.founder;
    document.getElementById('facultyGrid').innerHTML = `
      <article class="faculty-card">
        <figure class="faculty-photo m-0">
          <img src="${escapeHTML(founder.image)}" alt="${escapeHTML(t(founder.alt))}" loading="lazy">
        </figure>
        <div class="faculty-content">
          <p class="faculty-role">${escapeHTML(t(founder.role))}</p>
          <h3>${escapeHTML(founder.name)}</h3>
          <p>${escapeHTML(t(founder.bio))}</p>
          <p class="!mb-0 !font-semibold !text-slate-700">${escapeHTML(t(founder.education))}</p>
          <div class="faculty-credentials">${founder.credentials.map((key) => `
            <span class="credential-chip">${escapeHTML(t(key))}</span>
          `).join('')}</div>
        </div>
      </article>
    `;
  }

  function renderResources() {
    document.getElementById('resourcesGrid').innerHTML = data.resources.map((item) => `
      <article class="resource-card">${icon(item.icon)}<span>${escapeHTML(t(item.title))}</span></article>
    `).join('');
  }

  function renderLocations() {
    document.getElementById('locationsGrid').innerHTML = data.locations.map((location) => `
      <article class="location-card">
        <h3>${escapeHTML(t(location.title))}</h3>
        <p>${escapeHTML(t(location.address))}</p>
        <a href="${escapeHTML(location.url)}" target="_blank" rel="noopener noreferrer">${icon('map-pin')}${escapeHTML(t('viewMap'))}</a>
      </article>
    `).join('');
  }

  function renderTopics() {
    const select = document.querySelector('select[name="subject"]');
    const selectedTopic = select.value;
    select.innerHTML = `<option value="">${escapeHTML(t('formSelect'))}</option>` + data.topics.map((key) => `
      <option value="${escapeHTML(key)}">${escapeHTML(t(key))}</option>
    `).join('');
    select.value = selectedTopic;
  }

  function applyLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.body.classList.toggle('bn', language === 'bn');
    document.title = language === 'bn'
      ? 'জুরিস্ট লিগ্যাল ইনস্টিটিউট | আইনি পরামর্শ, শিক্ষা ও গবেষণা'
      : 'Jurist Legal Institute | Legal Counsel, Education & Research';
    document.getElementById('metaDescription').content = language === 'bn'
      ? 'জুরিস্ট লিগ্যাল ইনস্টিটিউট সততা ও অঙ্গীকারের সঙ্গে বাংলাদেশে পেশাগত আইনি পরামর্শ, মামলা পরিচালনা, শিক্ষা এবং প্রাতিষ্ঠানিক সহায়তা প্রদান করে।'
      : 'Jurist Legal Institute provides professional legal counsel, advocacy, education and institutional support in Bangladesh, guided by integrity and commitment.';

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    document.querySelector('.main-nav').setAttribute('aria-label', t('navAria'));
    document.querySelector('.main-nav').querySelectorAll('a').forEach((link) => {
      link.setAttribute('aria-label', link.textContent.trim());
    });
    document.querySelector('.site-header a[aria-label]').setAttribute('aria-label',
      language === 'bn' ? 'জুরিস্ট লিগ্যাল ইনস্টিটিউট — মূল পাতা' : 'Jurist Legal Institute home');

    const languageToggle = document.getElementById('languageToggle');
    languageToggle.setAttribute('aria-label', t(language === 'bn' ? 'languageAriaEn' : 'languageAriaBn'));
    languageToggle.querySelectorAll('[data-language-option]').forEach((option) => {
      option.classList.toggle('is-current', option.dataset.languageOption === language);
    });
    const menuButton = document.getElementById('menuToggle');
    const isMenuOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-label', t(isMenuOpen ? 'menuClose' : 'menuOpen'));
    document.querySelectorAll('#contactForm input,#contactForm textarea').forEach((element) => {
      element.setAttribute('aria-label', element.closest('label').querySelector('span').textContent);
    });

    renderPrinciples();
    renderFilters();
    renderFocusAreas();
    renderCourseFilters();
    renderCourses();
    renderServices();
    renderValues();
    renderFaculty();
    renderResources();
    renderLocations();
    renderTopics();
    renderCourseOptions();
    refreshIcons();
    try {
      localStorage.setItem('jli-language', language);
    } catch {
      // The page still works when browser storage is unavailable.
    }
  }

  document.getElementById('languageToggle').addEventListener('click', () => {
    applyLanguage(language === 'en' ? 'bn' : 'en');
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    }
  });

  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  const closeMenu = () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', t('menuOpen'));
    document.body.classList.remove('menu-open');
  };
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', t(isOpen ? 'menuClose' : 'menuOpen'));
    document.body.classList.toggle('menu-open', isOpen);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.getElementById('courseSearch').addEventListener('input', renderCourses);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        nav.querySelectorAll('a').forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, {rootMargin: '-25% 0px -65% 0px'});
    document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
  }
  window.addEventListener('scroll', () => {
    document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 12);
  }, {passive: true});

  document.getElementById('contactForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const status = document.getElementById('formStatus');
    status.classList.remove('form-status-error');
    if (!form.reportValidity()) {
      status.textContent = t('formInvalid');
      status.classList.add('form-status-error');
      return;
    }
    const values = new FormData(form);
    const selectedTopic = t(values.get('subject'));
    const courseIndex = values.get('course');
    const selectedCourse = courseIndex === ''
      ? ''
      : (language === 'bn' ? data.courses[Number(courseIndex)].bn : data.courses[Number(courseIndex)].en);
    const subject = `${selectedTopic} — Jurist Legal Institute`;
    const body = [
      `${t('formName')}: ${values.get('name')}`,
      `${t('formEmail')}: ${values.get('email')}`,
      `${t('formSubject')}: ${selectedTopic}`,
      ...(selectedCourse ? [`${t('formCourseLabel')}: ${selectedCourse}`] : []),
      '',
      `${t('formMessage')}: ${values.get('message')}`
    ].join('\n');
    status.textContent = t('formSuccess');
    window.location.href = `mailto:ad.parvez.cht@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  applyLanguage(language);
})();
