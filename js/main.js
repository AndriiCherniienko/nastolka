(function () {
  const STORAGE_KEY = "nastolka-lang";

  function detectLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "uk" || saved === "en") return saved;
    const nav = (navigator.language || "en").toLowerCase();
    return nav.startsWith("uk") ? "uk" : "en";
  }

  function applyLang(lang) {
    document.documentElement.lang = lang === "uk" ? "uk" : "en";
    document.documentElement.dataset.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.setLang === lang ? "true" : "false");
    });
    const title = document.querySelector("title[data-title-en]");
    if (title) {
      document.title = lang === "uk" ? title.dataset.titleUk : title.dataset.titleEn;
    }
  }

  applyLang(detectLang());

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.setLang));
  });

  const menu = document.querySelector("[data-menu]");
  const nav = document.querySelector(".nav");
  if (menu && nav) {
    menu.addEventListener("click", () => nav.classList.toggle("open"));
  }

  if (new URLSearchParams(location.search).get("success") === "1") {
    document.querySelectorAll(".success").forEach((el) => el.classList.add("show"));
  }
})();
