// قائمة الهاتف والتحقق من نموذج التواصل
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(opened));
      toggle.textContent = opened ? '✕' : '☰';
    });
  }

  const form = document.getElementById('contactForm');
  const message = document.getElementById('formMessage');
  if (form && message) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      message.textContent = 'تم استلام رسالتك بنجاح (عرض تجريبي).';
      form.reset();
    });
  }
});
