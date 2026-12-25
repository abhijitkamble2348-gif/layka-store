document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const status = document.getElementById('form-status');

  status.textContent = `Thanks, ${name}! Your message has been received. We'll get back to you soon.`;
  this.reset();
});