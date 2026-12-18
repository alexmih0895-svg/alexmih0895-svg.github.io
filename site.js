const lightbox = document.querySelector('.lightbox');
const preview = lightbox.querySelector('img');
let trigger;

for (const link of document.querySelectorAll('[data-gallery]')) {
  link.addEventListener('click', event => {
    if (typeof lightbox.showModal !== 'function' || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    trigger = link;
    preview.alt = link.querySelector('img').alt;
    preview.src = link.href;
    lightbox.showModal();
  });
}

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener('close', () => {
  preview.removeAttribute('src');
  trigger?.focus();
});

const languageLink = document.querySelector('[data-language]');
const languageURL = new URL(languageLink.href);
function syncLanguageLink() {
  languageURL.hash = window.location.hash;
  languageLink.href = languageURL.href;
}
syncLanguageLink();
window.addEventListener('hashchange', syncLanguageLink);
