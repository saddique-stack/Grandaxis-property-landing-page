  AOS.init({ duration: 800, once: true, easing: 'ease-out' });

  // Sticky navbar effect
  window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // Animated counters
  const counters = document.querySelectorAll('.counter');
  const startCounting = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = parseInt(counter.getAttribute('data-target'));
        const current = parseInt(counter.innerText);
        const increment = Math.ceil(target / 25);
        if (current < target) {
          counter.innerText = current + increment;
          setTimeout(updateCount, 25);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };
  
  const statsSection = document.querySelector('.bg-white .row');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounting();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  if(statsSection) observer.observe(statsSection);