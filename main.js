document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Tabs for properties
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const lists = Array.from(document.querySelectorAll('.property-list'));

  function showCategory(cat) {
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
    lists.forEach(l => {
      l.classList.toggle('hidden', l.dataset.cat !== cat);
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      showCategory(cat);
    });
  });

  // Default show first tab
  const active = tabBtns.find(b => b.classList.contains('active'));
  if (active) showCategory(active.dataset.cat);

  // Simple contact form handler
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      // Here, you'd normally send to a server. For demo, show a confirmation.
      alert(`Thanks ${name || 'there'}! We received your message and will respond to ${email || 'your email'}.`);
      form.reset();
    });
  }

  // Mobile menu toggle
  const burger = document.querySelector('.burger');
  const mainNav = document.getElementById('mainNav');
  if (burger && mainNav) {
    burger.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile menu when a nav link is clicked
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (mainNav.classList.contains('open')) {
          mainNav.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }
});
