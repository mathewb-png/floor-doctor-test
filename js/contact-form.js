/**
 * Contact form — submit via Web3Forms API, then redirect to thank-you.html
 * (avoids Web3Forms default success UI)
 */
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const statusEl = document.getElementById('formStatus');
  const submitBtn = form.querySelector('button[type="submit"]');
  const thankYouUrl = new URL('/thank-you', window.location.origin).href;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
    }
    setStatus('Sending your message…', 'pending');

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        window.location.href = thankYouUrl;
        return;
      }

      setStatus(result.message || 'Something went wrong. Please try again or call us.', 'error');
    } catch (err) {
      setStatus('Unable to send right now. Please call (928) 279-2329.', 'error');
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
    }
  });

  function setStatus(message, type) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.hidden = false;
    statusEl.className = 'form-status form-status--' + type;
  }
})();
