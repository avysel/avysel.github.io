// Thème clair/sombre et langue FR/EN. Le français est dans le HTML,
// l'anglais dans les attributs data-en (texte) et data-en-label (aria-label).
const root = document.documentElement;

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* stockage indisponible */ } },
};

function setTheme(theme) {
  root.dataset.theme = theme;
  store.set('theme', theme);
}

const texts = [...document.querySelectorAll('[data-en]')].map((el) => ({ el, fr: el.textContent, en: el.dataset.en }));
const labels = [...document.querySelectorAll('[data-en-label]')].map((el) => ({ el, fr: el.getAttribute('aria-label'), en: el.dataset.enLabel }));

function setLang(lang) {
  root.lang = lang;
  texts.forEach((t) => { t.el.textContent = t[lang]; });
  labels.forEach((l) => l.el.setAttribute('aria-label', l[lang]));
  store.set('lang', lang);
}

document.getElementById('theme').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
document.getElementById('lang').addEventListener('click', () => setLang(root.lang === 'fr' ? 'en' : 'fr'));

if (store.get('theme') === 'dark') setTheme('dark');
if (store.get('lang') === 'en') setLang('en');
