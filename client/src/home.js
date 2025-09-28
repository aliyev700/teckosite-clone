window.addEventListener("load", () => {
    // последовательное появление
    setTimeout(() => {
      document.getElementById("hero-title").classList.add("opacity-100", "translate-y-0");
    }, 100);

    setTimeout(() => {
      document.getElementById("hero-subtitle").classList.add("opacity-100", "translate-y-0");
    }, 500);

    setTimeout(() => {
      document.getElementById("hero-buttons").classList.add("opacity-100", "translate-y-0");
    }, 900);
   
  });

  setTimeout(() => {
    document.getElementById("hero-embrace").classList.add("opacity-100", "translate-y-0");
  }, 900);


  setTimeout(() => {
    document.getElementById("hero-number").classList.add("opacity-100", "translate-y-0");
  }, 900);
  window.addEventListener("load", () => {
    // делаем последовательное появление
    setTimeout(() => {
      document.getElementById("hero-title").classList.add("opacity-100", "translate-y-0");
    }, 100);

    setTimeout(() => {
      document.getElementById("hero-subtitle").classList.add("opacity-100", "translate-y-0");
    }, 500);

    setTimeout(() => {
      document.getElementById("hero-buttons").classList.add("opacity-100", "translate-y-0");
    }, 900);
  });

     // Simple mobile menu toggle
     document.addEventListener('DOMContentLoaded', function() {
        const mobileMenuButton = document.querySelector('[data-mobile-menu-button]');
        const mobileMenu = document.querySelector('[data-mobile-menu]');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
            });
        }
    });


    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
          const from = parseInt(counter.getAttribute('data-from'));
          const to = parseInt(counter.getAttribute('data-to'));
          const duration = 2000; // Длительность анимации в мс
          let start = null;
    
          function step(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const value = Math.min(Math.floor(from + (to - from) * (progress / duration)), to);
            counter.textContent = value.toLocaleString(); // Добавляем разделители тысяч
            if (progress < duration) {
              requestAnimationFrame(step);
            } else {
              counter.textContent = to.toLocaleString();
            }
          }
    
          requestAnimationFrame(step);
        });
      }
    
      // Запускаем анимацию при загрузке страницы
      window.addEventListener('load', animateCounters);
    

      setTimeout(() => {
        document.getElementById("unleash-text").classList.add("opacity-100", "translate-y-0");
      }, 900);


      setTimeout(() => {
        document.getElementById("itcons").classList.add("opacity-100", "translate-y-0");
      }, 900);


      const blogTrack = document.querySelector('#blogTrack');
      const blogPrev = document.querySelector('#blogPrev');
      const blogNext = document.querySelector('#blogNext');

      function blogCardWidth() {
        const first = blogTrack?.querySelector('article');
        return first ? first.getBoundingClientRect().width + 24 : 400; // 24 = gap
      }
      blogPrev?.addEventListener('click', () => 
        blogTrack.scrollBy({ left: -blogCardWidth(), behavior: 'smooth' })
      );
      blogNext?.addEventListener('click', () => 
        blogTrack.scrollBy({ left: blogCardWidth(), behavior: 'smooth' })
      );


      const track = document.querySelector("#projTrack");
      const prev = document.querySelector("#projPrev");
      const next = document.querySelector("#projNext");

      function cardWidth() {
        const first = track?.querySelector("a");
        return first ? first.getBoundingClientRect().width + 24 : 400; // 24 = gap
      }
      prev?.addEventListener("click", () =>
        track.scrollBy({ left: -cardWidth(), behavior: "smooth" })
      );
      next?.addEventListener("click", () =>
        track.scrollBy({ left: cardWidth(), behavior: "smooth" })
      );