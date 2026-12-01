(function () {
  'use strict';

  const frame = document.getElementById('fortuno-bpo-ab-frame');
  if (!frame) return;

  const pageOrigin = 'https://fortuno-bpo.github.io';
  const pageUrl = `${pageOrigin}/fortuno-bpo-interno-ab/`;
  const fallbackHeight = 720;

  frame.src = pageUrl;

  window.addEventListener('message', function (event) {
    if (event.source !== frame.contentWindow || event.origin !== pageOrigin) return;
    const message = event.data || {};

    if (message.type === 'fortuno:height') {
      const height = Number(message.height);
      if (Number.isFinite(height) && height > 0) {
        frame.style.height = `${Math.max(fallbackHeight, Math.ceil(height))}px`;
      }
    }

    if (message.type === 'fortuno:scroll' && message.id === 'formulario') {
      const top = frame.getBoundingClientRect().top + window.scrollY + Number(message.top || 0);
      window.scrollTo({ top: Math.max(0, top - 24), behavior: 'smooth' });
    }

    if (message.type === 'fortuno:open-whatsapp' && typeof message.url === 'string') {
      window.open(message.url, '_blank', 'noopener,noreferrer');
    }
  });
})();
