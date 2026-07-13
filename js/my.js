document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.querySelector('.menue'); 
  const fixed   = document.querySelector('.fixed'); 

  if (!menuBtn || !fixed) return;

  // فتح القائمة
  menuBtn.addEventListener('click', () => {
    fixed.classList.remove('remove'); 
  });


  fixed.addEventListener('click', (e) => {
    if (e.target === fixed) fixed.classList.add('remove'); 
  });


  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fixed.classList.add('remove');
  });
});












  const section = document.querySelector(".section-four");
  const counters = document.querySelectorAll(".card .card__top");
  let started = false; 

  function animateValue(el, end, duration = 1500) {
    const start = 0;
    let startTs = null;

    function step(ts) {
      if (!startTs) startTs = ts;
      const progress = Math.min((ts - startTs) / duration, 1);
      el.textContent = Math.floor(progress * (end - start) + start);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  window.addEventListener("scroll", () => {
    if (!started && window.scrollY >= section.offsetTop - 100) {
      counters.forEach((el) => {
        const target = Number(el.dataset.width) || 0;
        animateValue(el, target, 1500);
      });
      started = true;
    }
  });


const scrolBot = document.querySelectorAll(".scrolBot");


const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view"); 
  
        observer.unobserve(entry.target);
      } else {
        
      }
    });
  },
  {
    root: null,          
    threshold: 0.1,      
    rootMargin: "0px 0px -50px 0px", 
  }
);

scrolBot.forEach((el) => observer.observe(el));











const scrolEls = document.querySelectorAll(".scrolunder");

const under = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("scrolunder-in-view");
      observer.unobserve(entry.target);
    } else {

    }
  });
}, { threshold: 0.7});

scrolEls.forEach((el) => under.observe(el));


















