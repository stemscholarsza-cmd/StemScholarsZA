// Helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* Mobile nav toggle */
const navToggle = $(".nav-toggle");
const navMenu = $("#nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when clicking a link
  $$("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* Pricing plan selection -> fills hidden field in contact form */
const selectedPlan = $("#selectedPlan");
$$("[data-plan]").forEach(btn => {
  btn.addEventListener("click", () => {
    const plan = btn.getAttribute("data-plan");
    if (selectedPlan) selectedPlan.value = plan || "";
  });
});

/* FAQ accordion */
$$(".faq-q").forEach(btn => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const answer = btn.nextElementSibling;

    btn.setAttribute("aria-expanded", String(!expanded));
    if (answer) answer.hidden = expanded;
  });
});

/* Quick form (hero card) */
const quickForm = $("#quickForm");
const quickMsg = $("#quickMsg");

if (quickForm) {
  quickForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(quickForm).entries());
    if (!data.name || !data.phone || !data.grade || !data.subject) {
      if (quickMsg) quickMsg.textContent = "Please complete all required fields.";
      return;
    }

    if (quickMsg) {
      quickMsg.textContent = "Thanks! We’ll contact you shortly to confirm a time.";
    }
    quickForm.reset();
  });
}

/* Contact form */
const contactForm = $("#contactForm");
const contactMsg = $("#contactMsg");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(contactForm).entries());

    if (!data.name || !data.email || !data.phone || !data.grade || !data.subject || !data.format) {
      if (contactMsg) contactMsg.textContent = "Please fill in all required fields.";
      return;
    }

    if (contactMsg) {
      const planText = data.plan ? ` (Plan: ${data.plan})` : "";
      contactMsg.textContent = `Booking received${planText}! We’ll reply soon with available times.`;
    }

    contactForm.reset();
    if (selectedPlan) selectedPlan.value = "";
  });
}

/* Footer year */
const year = $("#year");
if (year) year.textContent = new Date().getFullYear();

/* Back to top button */
const toTop = $("#toTop");
const toggleToTop = () => {
  if (!toTop) return;
  toTop.hidden = window.scrollY < 600;
};
window.addEventListener("scroll", toggleToTop);
toggleToTop();

if (toTop) {
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}