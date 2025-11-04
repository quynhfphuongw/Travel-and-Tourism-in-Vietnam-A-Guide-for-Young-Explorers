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

