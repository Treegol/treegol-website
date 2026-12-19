document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu-btn');
  const links = document.querySelector('.links');

  if (button && links) {
    button.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? '×' : '☰';
    });
  }

  const form = document.querySelector('#contact-form');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitButton = form.querySelector('[type="submit"]');
      const originalText = submitButton ? submitButton.textContent : '';

      const data = new FormData(form);

      const payload = {
        name: data.get('name') || '',
        email: data.get('email') || '',
        phone: data.get('phone') || '',
        subject: data.get('subject') || 'General enquiry',
        message: data.get('message') || '',
        organisation: data.get('organisation') || ''
      };

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
      }

      try {
        const response = await fetch(
          'https://treegol-contact-form.bukastan.workers.dev',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Unable to send enquiry.');
        }

        form.reset();
        alert('Thank you. Your enquiry has been sent successfully.');
      } catch (error) {
        alert('Your enquiry could not be sent. Please try again.');
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalText;
        }
      }
    });
  }
});
