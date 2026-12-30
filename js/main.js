(function () {
  const menu = document.querySelector("[data-menu]");
  const nav = document.querySelector(".nav");
  if (menu && nav) {
    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      menu.setAttribute("aria-expanded", open ? "true" : "false");
      menu.setAttribute("aria-label", open ? "Close menu" : "Menu");
      menu.textContent = open ? "✕" : "☰";
    };

    menu.addEventListener("click", (event) => {
      event.stopPropagation();
      setMenu(!nav.classList.contains("open"));
    });
    nav.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
  }

  function isLocalPreview() {
    return location.hostname === "localhost" || location.hostname === "127.0.0.1";
  }

  function popupCopy(formName) {
    if (formName === "delete-account") {
      return {
        title: "Request received",
        text: "We will find the profile by nickname and delete the account.",
      };
    }
    return {
      title: "Message sent",
      text: "We will reply if you left an email.",
    };
  }

  function goHome() {
    location.href = "/";
  }

  function showPopup(formName) {
    const copy = popupCopy(formName);
    const overlay = document.createElement("div");
    overlay.className = "popup-overlay";
    overlay.innerHTML =
      '<div class="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title">' +
      '<h2 id="popup-title"></h2>' +
      "<p></p>" +
      '<button class="btn" type="button">Close</button>' +
      "</div>";
    overlay.querySelector("h2").textContent = copy.title;
    overlay.querySelector("p").textContent = copy.text;
    document.body.appendChild(overlay);
    document.body.classList.add("popup-open");

    const closeBtn = overlay.querySelector("button");
    closeBtn.focus();

    function close() {
      overlay.remove();
      document.body.classList.remove("popup-open");
      goHome();
    }

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) close();
    });
    document.addEventListener("keydown", function onKey(event) {
      if (event.key === "Escape") {
        document.removeEventListener("keydown", onKey);
        close();
      }
    });
  }

  function captchaReady(form) {
    const widget = form.querySelector(".g-recaptcha, iframe[src*='recaptcha']");
    if (!widget) return true;
    const response = form.querySelector("[name='g-recaptcha-response']");
    return Boolean(response && response.value);
  }

  const params = new URLSearchParams(location.search);
  if (params.get("success") === "1") {
    const form = document.querySelector("form[data-netlify]");
    showPopup(form ? form.getAttribute("name") : "support");
  }

  document.querySelectorAll("form[data-netlify]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = form.querySelector("[name='name']");
      const subject = form.querySelector("[name='subject']");
      if (subject) {
        const who = name && name.value.trim();
        const kind = form.getAttribute("name") === "delete-account" ? "account deletion" : "support";
        subject.value = who ? `Nastolka ${kind} from ${who}` : `Nastolka ${kind}`;
      }

      const error = form.querySelector(".form-error");
      if (error) error.hidden = true;

      if (!captchaReady(form)) {
        if (error) {
          error.hidden = false;
          error.textContent = "Please complete the captcha.";
        }
        return;
      }

      const button = form.querySelector("[type='submit']");
      if (button) {
        button.disabled = true;
        button.dataset.label = button.textContent;
        button.textContent = "Sending...";
      }

      try {
        if (!isLocalPreview()) {
          const response = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(new FormData(form)).toString(),
          });
          if (!response.ok) throw new Error("submit failed");
        }
        form.reset();
        showPopup(form.getAttribute("name"));
      } catch (err) {
        if (error) {
          error.hidden = false;
          error.textContent = "Could not send. Please try again.";
        }
        if (button) {
          button.disabled = false;
          button.textContent = button.dataset.label || "Send";
        }
      }
    });
  });
})();
