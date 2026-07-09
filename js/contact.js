/* ============================================================
   contact.js — form validation + Web3Forms email integration
   ============================================================ */
(function () {
  'use strict';

  // ============================================================
  // CONFIGURATION: Add your Web3Forms Access Key here!
  // 1. Visit https://web3forms.com/ and enter your email.
  // 2. You will receive a free Access Key in your inbox.
  // 3. Paste the Access Key below to make your contact form work.
  // ============================================================
  const WEB3FORMS_ACCESS_KEY = "b050b2bd-c56e-4ed7-93d4-989394496a4f";

  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: form.querySelector('#cf-name'),
    email: form.querySelector('#cf-email'),
    message: form.querySelector('#cf-message')
  };
  const sendBtn = document.getElementById('send-btn');
  const success = document.getElementById('form-success');

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, message) {
    const group = input.closest('.form-group');
    const errEl = group.querySelector('.error-msg');
    if (message) {
      group.classList.add('invalid');
      errEl.textContent = message;
      return false;
    }
    group.classList.remove('invalid');
    errEl.textContent = '';
    return true;
  }

  function validateName() {
    const v = fields.name.value.trim();
    if (!v) return setError(fields.name, 'Please enter your name.');
    if (v.length < 2) return setError(fields.name, 'Name must be at least 2 characters.');
    return setError(fields.name, '');
  }

  function validateEmail() {
    const v = fields.email.value.trim();
    if (!v) return setError(fields.email, 'Please enter your email.');
    if (!EMAIL_RE.test(v)) return setError(fields.email, 'Please enter a valid email address.');
    return setError(fields.email, '');
  }

  function validateMessage() {
    const v = fields.message.value.trim();
    if (!v) return setError(fields.message, 'Please write a message.');
    if (v.length < 10) return setError(fields.message, 'Message must be at least 10 characters.');
    return setError(fields.message, '');
  }

  // live validation once a field was touched
  fields.name.addEventListener('blur', validateName);
  fields.email.addEventListener('blur', validateEmail);
  fields.message.addEventListener('blur', validateMessage);
  Object.values(fields).forEach((input) => {
    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('invalid')) {
        if (input === fields.name) validateName();
        if (input === fields.email) validateEmail();
        if (input === fields.message) validateMessage();
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const ok = [validateName(), validateEmail(), validateMessage()].every(Boolean);
    if (!ok) {
      const firstInvalid = form.querySelector('.form-group.invalid input, .form-group.invalid textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    sendBtn.disabled = true;
    const original = sendBtn.querySelector('.btn-label');
    if (original) original.textContent = 'Sending…';

    // ------------------------------------------------------------
    // Scenario A: Demo Mode (No Access Key configured)
    // ------------------------------------------------------------
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
      setTimeout(() => {
        sendBtn.disabled = false;
        if (original) original.textContent = 'Send Message';
        form.reset();

        // Style the alert block as Warning (orange)
        success.style.background = 'rgba(245, 158, 11, 0.1)';
        success.style.borderColor = 'rgba(245, 158, 11, 0.4)';
        success.style.color = '#FBBF24';
        
        success.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:22px; height:22px; flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span><strong>Demo Mode:</strong> Message simulated. To get real emails, add your <strong>Web3Forms key</strong> in <code>js/contact.js</code>.</span>
        `;
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 8000);
      }, 1000);
      return;
    }

    // ------------------------------------------------------------
    // Scenario B: Live Mode (Web3Forms API POST request)
    // ------------------------------------------------------------
    const formData = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      message: fields.message.value.trim(),
      subject: `New Message from Portfolio: ${fields.name.value.trim()}`,
      from_name: "Portfolio Contact Form"
    };

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(async (response) => {
      const json = await response.json();
      if (response.ok) {
        // Style as Success (green)
        success.style.background = 'rgba(34, 197, 94, 0.1)';
        success.style.borderColor = 'rgba(34, 197, 94, 0.4)';
        success.style.color = '#4ADE80';

        success.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:22px; height:22px; flex-shrink:0;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <span>Message sent successfully! I will get back to you soon.</span>
        `;
        form.reset();
      } else {
        // Style as Error (red)
        success.style.background = 'rgba(239, 68, 68, 0.1)';
        success.style.borderColor = 'rgba(239, 68, 68, 0.4)';
        success.style.color = '#F87171';

        success.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:22px; height:22px; flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span><strong>Error:</strong> ${json.message || 'Unable to send message.'}</span>
        `;
      }
    })
    .catch((error) => {
      console.error('Submission error:', error);
      // Style as Error (red)
      success.style.background = 'rgba(239, 68, 68, 0.1)';
      success.style.borderColor = 'rgba(239, 68, 68, 0.4)';
      success.style.color = '#F87171';

      success.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:22px; height:22px; flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <span><strong>Network Error:</strong> Please check your internet connection and try again.</span>
      `;
    })
    .finally(() => {
      sendBtn.disabled = false;
      if (original) original.textContent = 'Send Message';
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 6500);
    });
  });
})();
