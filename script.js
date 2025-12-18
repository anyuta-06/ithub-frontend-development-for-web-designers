// ===== Helpers =====
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

// ===== Mobile menu =====
const navToggle = $("#navToggle");
const navMenu = $("#navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when clicking a link
  $$(".nav__link", navMenu).forEach((a) => {
    a.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!navMenu.classList.contains("is-open")) return;
    const isInside = navMenu.contains(e.target) || navToggle.contains(e.target);
    if (!isInside) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// ===== Reveal on scroll =====
const revealEls = $$(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealEls.forEach((el) => io.observe(el));

// ===== Accordion =====
const acc = $("#accordion");
if (acc) {
  const items = $$(".acc-item", acc);

  items.forEach((item) => {
    const btn = $(".acc-btn", item);
    const panel = $(".acc-panel", item);

    if (!btn || !panel) return;

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";

      // Close all
      items.forEach((it) => {
        const b = $(".acc-btn", it);
        const p = $(".acc-panel", it);
        if (!b || !p) return;
        b.setAttribute("aria-expanded", "false");
        p.style.maxHeight = "0px";
      });

      // Open current (if it was closed)
      if (!expanded) {
        btn.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });
}

// ===== Back to top =====
const toTop = $("#toTop");
if (toTop) {
  const toggleToTop = () => {
    if (window.scrollY > 500) toTop.classList.add("is-show");
    else toTop.classList.remove("is-show");
  };

  window.addEventListener("scroll", toggleToTop, { passive: true });
  toggleToTop();

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== Form (demo) =====
const form = $("#leadForm");
const toast = $("#toast");

if (form && toast) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // В учебном проекте обычно показывают success‑сообщение без реальной отправки
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim() || "друг";

    toast.textContent = `Спасибо, ${name}! Заявка принята. (Демо) Мы свяжемся с вами по email.`;
    toast.classList.add("is-show");

    form.reset();

    setTimeout(() => {
      toast.classList.remove("is-show");
      toast.textContent = "";
    }, 4500);
  });
}

