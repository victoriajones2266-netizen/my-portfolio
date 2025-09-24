// ========== Base UX niceties ==========
document.getElementById('year').textContent = new Date().getFullYear();

// ========== GA4 utilities ==========
const DEBUG_GA = true; // set to false before going live

function sendEvent(eventName, params = {}) {
  const payload = DEBUG_GA ? { ...params, debug_mode: true } : params;
  if (typeof gtag === 'function') {
    gtag('event', eventName, payload);
  } else {
    console.log('[GA4 pending]', eventName, payload);
  }
}

// ========== Wire up after DOM is ready ==========
document.addEventListener('DOMContentLoaded', () => {
  // --- Contact Me (mailto) lead tracking ---
  const ctaLink = document.getElementById('cta-btn');
  if (ctaLink) {
    ctaLink.addEventListener('click', () => {
      sendEvent('generate_lead', {
        method: 'email',
        link_text: 'Contact Me',
        location: 'header'
      });
      sendEvent('contact_email_click', {
        link_url: ctaLink.href,
        location: 'header'
      });
    }, { passive: true });
  }

  // --- Project links: open in new tab + track ---
  const projectLinks = document.querySelectorAll('.view-project');
  projectLinks.forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const url = a.getAttribute('href') || '';
      const name = a.dataset.project || 'Unknown Project';

      sendEvent('project_view', {
        project_name: name,
        ui_section: 'projects_list'
      });

      const win = window.open(url, '_blank');
      if (win) win.opener = null;
    });
  });

  // --- (Optional) Global outbound link tracking ---
  /*
  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const url = link.getAttribute('href');
    const isExternal = /^https?:\/\//i.test(url) && !url.includes(location.hostname);
    if (isExternal) {
      sendEvent('click_outbound', {
        link_url: url,
        link_text: (link.textContent || '').trim().slice(0, 80)
      });
    }
  }, { passive: true });
  */
});
