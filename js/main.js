(function () {
  const menu = document.querySelector("[data-menu]");
  const nav = document.querySelector(".nav");
  if (menu && nav) {
    menu.addEventListener("click", () => nav.classList.toggle("open"));
  }

  if (new URLSearchParams(location.search).get("success") === "1") {
    document.querySelectorAll(".success").forEach((el) => el.classList.add("show"));
  }

  document.querySelectorAll("form[data-netlify]").forEach((form) => {
    form.addEventListener("submit", () => {
      const name = form.querySelector("[name='name']");
      const subject = form.querySelector("[name='subject']");
      if (!subject) return;
      const who = name && name.value.trim();
      const kind = form.getAttribute("name") === "delete-account" ? "account deletion" : "support";
      subject.value = who ? `Nastolka ${kind} from ${who}` : `Nastolka ${kind}`;
    });
  });
})();
