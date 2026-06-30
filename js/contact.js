document.addEventListener('DOMContentLoaded', function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  var submitBtn = form.querySelector('.submit-btn');
  var statusEl = document.createElement('div');
  statusEl.className = 'api-status';
  form.appendChild(statusEl);

  submitBtn.addEventListener('click', function () {
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var subject = document.getElementById('subject').value.trim();
    var enquiry = document.getElementById('enquiry').value;
    var message = document.getElementById('messages').value.trim();

    if (!name || !email || !message) {
      setStatus(statusEl, 'Please fill in your name, email, and message.', 'error');
      return;
    }

    var originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span>';
    setStatus(statusEl, 'Connecting to server, this may take up to 60 seconds...', '');

    apiPost('/api/contact', {
      name: name,
      email: email,
      subject: subject,
      enquiryType: enquiry,
      message: message
    })
      .then(function () {
        setStatus(statusEl, 'Your message has been sent successfully!', 'success');
        form.querySelectorAll('input, textarea').forEach(function (field) {
          field.value = '';
        });
      })
      .catch(function () {
        setStatus(statusEl, 'Something went wrong. Please try again later.', 'error');
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      });
  });
});
