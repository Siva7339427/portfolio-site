// smooth scroll for nav links
document.querySelectorAll('.navbar a').forEach(a => {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// contact form: mailto fallback + feedback
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const openMailBtn = document.getElementById('openMailBtn');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('name') || {}).value || 'Anonymous';
    const email = (document.getElementById('email') || {}).value || '';
    const message = (document.getElementById('message') || {}).value || '';
    const subject = encodeURIComponent('Portfolio message from ' + name);
    const body = encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message);

    // Show brief feedback
    statusEl.textContent = 'Opening your mail client...';
    // open default mail client
    window.location.href = `mailto:cocsiva2002@gmail.com?subject=${subject}&body=${body}`;

    // After a short delay, clear form / update status
    setTimeout(() => {
      form.reset();
      statusEl.textContent = 'If your mail client did not open, use the "Open Mail Client" button or check your email app.';
    }, 900);
  });
}

// Open Mail Client button (same as submit fallback)
if (openMailBtn) {
  openMailBtn.addEventListener('click', () => {
    const name = (document.getElementById('name') || {}).value || 'Anonymous';
    const email = (document.getElementById('email') || {}).value || '';
    const message = (document.getElementById('message') || {}).value || '';
    const subject = encodeURIComponent('Portfolio message from ' + name);
    const body = encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message);
    window.location.href = `mailto:cocsiva2002@gmail.com?subject=${subject}&body=${body}`;
  });
}
