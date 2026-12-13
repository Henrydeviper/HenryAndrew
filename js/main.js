document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Projects Page Filter Tabs
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedCategory = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        projectCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          const shouldShow =
            selectedCategory === "all" || cardCategory === selectedCategory;
          card.classList.toggle("hidden", !shouldShow);
        });
      });
    });
  }

  // 4. Copy Email Button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");

  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", async () => {
      const address = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(address);
        const originalLabel = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = originalLabel;
        }, 1800);
      } catch {
        copyEmailBtn.textContent = address;
      }
    });
  }

  // 5. Contact Form Submission Handler
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("name");
      const senderName = nameInput ? nameInput.value.trim() : "there";

      formStatus.textContent = `Thanks, ${senderName}! Your message draft is ready—connect this form to a static endpoint like Formspree or email directly to receive submissions live.`;
      contactForm.reset();
    });
  }
});