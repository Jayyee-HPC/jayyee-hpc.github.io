'use strict';
(() => {
  const byId = (id) => document.getElementById(id);
  const themeButton = byId('theme');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem('jie-portfolio-theme'); } catch {}
  function setTheme(theme) {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
    themeButton.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
  }
  setTheme(preference || (systemTheme.matches ? 'dark' : 'light'));
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(preference);
    try { localStorage.setItem('jie-portfolio-theme', preference); } catch {}
  });
  systemTheme.addEventListener('change', (event) => {
    if (!preference) setTheme(event.matches ? 'dark' : 'light');
  });

  const navLinks = [...document.querySelectorAll('nav a')];
  const sections = navLinks.map((link) => document.querySelector(link.hash));
  let queued = false;
  function updateNav() {
    queued = false;
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let active = -1;
    sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= 110) active = i; });
    if (bottom && window.scrollY > 0) active = sections.length - 1;
    navLinks.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleNav() {
    if (!queued) { queued = true; requestAnimationFrame(updateNav); }
  }
  addEventListener('scroll', scheduleNav, { passive: true });
  addEventListener('resize', scheduleNav);
  updateNav();

  const archive = byId('archive');
  const launcher = byId('open-index');
  const repos = window.PORTFOLIO_REPOS;
  if (!Array.isArray(repos) || typeof archive.showModal !== 'function') return;
  const query = byId('repo-search');
  const type = byId('repo-type');
  const list = byId('repo-list');
  const node = (tag, className, value) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (value) el.textContent = value;
    return el;
  };
  function renderResults() {
    const term = query.value.trim().toLowerCase();
    const results = repos.filter((repo) => {
      if (type.value === 'fork' && !repo.fork || type.value === 'original' && repo.fork) return false;
      return [repo.name, repo.description, repo.language].some((v) => (v || '').toLowerCase().includes(term));
    });
    const fragment = document.createDocumentFragment();
    for (const repo of results) {
      const item = node('li');
      const link = node('a');
      link.href = 'https://github.com/Jayyee-HPC/' + encodeURIComponent(repo.name);
      const title = node('span', 'repo-title');
      title.append(node('strong', '', repo.name));
      if (repo.fork) title.append(node('span', 'fork', 'Fork'));
      link.append(title);
      if (repo.description) link.append(node('span', 'repo-detail', repo.description));
      if (repo.language) link.append(node('span', 'repo-meta', repo.language));
      item.append(link);
      fragment.append(item);
    }
    if (!results.length) fragment.append(node('li', 'empty', 'No matching repositories. Try another search or repository type.'));
    list.replaceChildren(fragment);
    list.scrollTop = 0;
    byId('result-count').textContent = results.length + ' of ' + repos.length + ' repositories';
  }
  launcher.setAttribute('aria-haspopup', 'dialog');
  launcher.setAttribute('aria-controls', 'archive');
  launcher.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    query.value = '';
    type.value = 'all';
    renderResults();
    archive.showModal();
    query.focus();
  });
  byId('close-index').addEventListener('click', () => archive.close());
  archive.addEventListener('click', (event) => {
    const rect = archive.getBoundingClientRect();
    if (event.target === archive && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) archive.close();
  });
  archive.addEventListener('close', () => launcher.focus({ preventScroll: true }));
  query.addEventListener('input', renderResults);
  type.addEventListener('change', renderResults);
})();
