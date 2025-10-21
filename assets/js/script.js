(function(){
  function onReady(fn){
    if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  onReady(function(){
    // Year in footer
    var yearEl = document.getElementById('year');
    if(yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile nav toggle
    var nav = document.getElementById('nav');
    var navToggle = document.getElementById('navToggle');
    if(nav && navToggle){
      navToggle.addEventListener('click', function(){
        var expanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', String(!expanded));
        nav.classList.toggle('show');
      });
      nav.addEventListener('click', function(e){
        if(e.target.tagName === 'A'){
          nav.classList.remove('show');
          navToggle.setAttribute('aria-expanded','false');
        }
      });
    }

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(e){
        var href = this.getAttribute('href');
        if(href.length > 1){
          var target = document.querySelector(href);
          if(target){
            e.preventDefault();
            target.scrollIntoView({behavior:'smooth',block:'start'});
            target.setAttribute('tabindex','-1');
            target.focus({preventScroll:true});
          }
        }
      });
    });

    // Tiny contact form handler — demo only
    var form = document.getElementById('contactForm');
    var status = document.getElementById('formStatus');
    if(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        if(!form.checkValidity()){
          status.textContent = 'Please complete the form.';
          return;
        }
        status.textContent = 'Sending...';
        setTimeout(function(){
          status.textContent = 'Thanks — message received (demo).';
          form.reset();
        }, 900);
      });
    }
  });
})();
