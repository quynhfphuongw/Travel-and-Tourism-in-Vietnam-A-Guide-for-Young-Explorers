document.addEventListener("DOMContentLoaded", () => {
  // Language switcher functionality
  const langSelect = document.getElementById("languageSwitcher");
  if (langSelect) {
    const setLang = (lang) => {
      // Ẩn/hiện nội dung theo ngôn ngữ
      document
        .querySelectorAll(".en")
        .forEach((e) => (e.style.display = lang === "en" ? "block" : "none"));
      document
        .querySelectorAll(".vi")
        .forEach((e) => (e.style.display = lang === "vi" ? "block" : "none"));
      localStorage.setItem("ve_lang", lang);
    };

    const stored = localStorage.getItem("ve_lang") || "en";
    langSelect.value = stored;
    setLang(stored);

    langSelect.addEventListener("change", (e) => setLang(e.target.value));
  }

  // Team carousel functionality
  const teamGrid = document.querySelector(".team-grid");
  if (teamGrid) {
    const members = document.querySelectorAll(".member");

    // Wrap team grid in carousel container
    const carousel = document.createElement("div");
    carousel.className = "team-carousel";
    teamGrid.parentNode.insertBefore(carousel, teamGrid);
    carousel.appendChild(teamGrid);

    // Add navigation buttons
    const prevButton = document.createElement("button");
    prevButton.className = "carousel-button prev";
    prevButton.innerHTML = "&#10094;"; // Left arrow
    prevButton.setAttribute("aria-label", "Previous member");

    const nextButton = document.createElement("button");
    nextButton.className = "carousel-button next";
    nextButton.innerHTML = "&#10095;"; // Right arrow
    nextButton.setAttribute("aria-label", "Next member");

    carousel.appendChild(prevButton);
    carousel.appendChild(nextButton);

    let currentIndex = 0;
    const membersPerView = Math.floor(carousel.offsetWidth / (300 + 40)); // member width + margins

    function updateCarousel() {
      const offset = -currentIndex * (300 + 40); // member width + margins
      teamGrid.style.transform = `translateX(${offset}px)`;

      // Update button states
      prevButton.style.display = currentIndex <= 0 ? "none" : "flex";
      nextButton.style.display =
        currentIndex >= members.length - membersPerView ? "none" : "flex";
    }

    prevButton.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });

    nextButton.addEventListener("click", () => {
      if (currentIndex < members.length - membersPerView) {
        currentIndex++;
        updateCarousel();
      }
    });

    // Initial setup
    updateCarousel();

    // Update on window resize
    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        currentIndex = 0;
        updateCarousel();
      }, 100);
    });
  }
});
