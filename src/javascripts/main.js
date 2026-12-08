import '@fontsource-variable/fraunces';
import '@fontsource-variable/work-sans';
import 'bootstrap/js/dist/collapse'; // only the Bootstrap JS this site uses (mobile nav + accordion)

// Accessible form validation for every .needs-validation form
document.querySelectorAll('.needs-validation').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = form.querySelector('.form-status');
    form.querySelectorAll('.form-control, .form-select').forEach((f) => f.setAttribute('aria-invalid', String(!f.checkValidity())));
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      form.querySelector(':invalid')?.focus();
      if (status) status.textContent = 'Please fix the highlighted fields.';
      return;
    }
    form.classList.remove('was-validated');
    if (status) status.textContent = "Thank you! We'll be in touch soon. (Demo form: connect Netlify Forms to send.)";
    form.reset();
  });
});
