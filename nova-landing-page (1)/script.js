/* ==============================
   Nova Landing Page — Interactions
   ============================== */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const backToTopButton = document.querySelector("#back-to-top");
  const contactForm = document.querySelector("#contact-form");
  const signupForm = document.querySelector("#signup-form");

  // Update the copyright year automatically.
  document.querySelector("#current-year").textContent = new Date().getFullYear();

  // Mobile navigation menu.
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute("aria-label", isExpanded ? "Menyuni ochish" : "Menyuni yopish");
      navMenu.classList.toggle("is-open", !isExpanded);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menyuni ochish");
      });
    });

    document.addEventListener("click", (event) => {
      const clickedInsideMenu = navMenu.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menyuni ochish");
      }
    });
  }

  // Show the back-to-top button after scrolling down.
  const handleScroll = () => {
    if (window.scrollY > 400) {
      backToTopButton.classList.add("is-visible");
    } else {
      backToTopButton.classList.remove("is-visible");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Demo form handling. Connect these forms to a backend or form service
  // before using them to collect real submissions.
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const feedback = document.querySelector("#contact-feedback");
      feedback.textContent = "Rahmat! Xabaringiz demo tarzida qabul qilindi.";
      contactForm.reset();
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!signupForm.reportValidity()) return;

      const feedback = document.querySelector("#signup-feedback");
      feedback.textContent = "Rahmat! Demo ro‘yxatdan o‘tish muvaffaqiyatli.";
      signupForm.reset();
    });
  }
});
