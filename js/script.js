document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('navToggle');
  const navList = document.querySelector('.nav-list');

  if(navToggle){
    navToggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      navList.classList.toggle('show');
    });
  }

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        navList.classList.remove('show');
        window.scrollTo({top: target.offsetTop - 64, behavior: 'smooth'});
      }
    });
  });

  // Simple contact form handling (no network)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const orig = btn.textContent;
      btn.textContent = 'Изпращане...';
      btn.disabled = true;
      setTimeout(()=>{
        btn.textContent = orig;
        btn.disabled = false;
        alert('Благодарим! Вашето съобщение е получено. Ще се свържем в рамките на 1-2 работни дни.');
        form.reset();
      }, 900);
    });
  }
});
