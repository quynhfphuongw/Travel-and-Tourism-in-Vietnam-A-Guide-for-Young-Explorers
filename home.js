// JavaScript Document
// HOME JS: slideshow + language toggle + controls + persistence

document.addEventListener("DOMContentLoaded", () => {
  const langSelect = document.getElementById("languageSwitcher");
  if (!langSelect) return;

  const setLang = (lang) => {
    // Ẩn/hiện nội dung theo ngôn ngữ
    document.querySelectorAll(".en").forEach(e => e.style.display = (lang === "en") ? "block" : "none");
    document.querySelectorAll(".vi").forEach(e => e.style.display = (lang === "vi") ? "block" : "none");
    localStorage.setItem("ve_lang", lang);
  };

  const stored = localStorage.getItem("ve_lang") || "en";
  langSelect.value = stored;
  setLang(stored);

  langSelect.addEventListener("change", e => setLang(e.target.value));
});
  //Slideshow//
  const slides = Array.from(document.querySelectorAll('.hero-slideshow .slide'));
  let current = 0;
  let timer = null;
  const delay = 3000; // 3 seconds

  const showSlide = (idx) => {
    slides.forEach((s, i) => {
      s.style.display = (i === idx) ? 'block' : 'none';
      if (i === idx) {
        s.classList.add('fade');
      } else {
        s.classList.remove('fade');
      }
    });
    current = idx;
  };

  const nextSlide = () => showSlide((current + 1) % slides.length);
  const prevSlide = () => showSlide((current - 1 + slides.length) % slides.length);

  // Start
  if (slides.length > 0) {
    showSlide(0);
    timer = setInterval(nextSlide, delay);
  }

  // Controls: prev / next buttons
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', function () {
      clearInterval(timer);
      prevSlide();
      timer = setInterval(nextSlide, delay);
    });
    nextBtn.addEventListener('click', function () {
      clearInterval(timer);
      nextSlide();
      timer = setInterval(nextSlide, delay);
    });
  }

  // Pause on mouse enter, resume on leave
  const hero = document.querySelector('.hero-slideshow');
  if (hero) {
    hero.addEventListener('mouseenter', () => { clearInterval(timer); });
    hero.addEventListener('mouseleave', () => { timer = setInterval(nextSlide, delay); 
	});
  }
 
