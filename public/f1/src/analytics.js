// Both production entry points share this tag. Keep local races out of GA4.
(() => {
  const id = document.currentScript.dataset.gaId;
  if (location.origin !== 'https://chase.hackx64.eu.org' || !/^G-[A-Z0-9]+$/.test(id)) return;
  if (document.getElementById('f1-ga4')) return;

  window.dataLayer ??= [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id, {allow_google_signals: false, allow_ad_personalization_signals: false});

  const tag = document.createElement('script');
  tag.id = 'f1-ga4';
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(tag);
})();
