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

  // 5. Contact Form Submission Handler (Live Formspree)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : "Send Message";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      formStatus.style.color = "var(--text-secondary)";
      formStatus.textContent = "Sending your message...";

      try {
        const payload = new URLSearchParams(new FormData(contactForm));
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: payload,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          }
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
          formStatus.style.color = "var(--status-live)";
          formStatus.textContent =
            "Message sent! Thank you for reaching out—I will get back to you soon.";
          contactForm.reset();
        } else {
          const apiMessage =
            Array.isArray(data.errors) && data.errors.length > 0
              ? data.errors.map((err) => err.message).join(" ")
              : data.error;

          formStatus.style.color = "#f87171";
          formStatus.textContent =
            apiMessage ||
            "Could not send message. Please try again or email henryawene@gmail.com directly.";
        }
      } catch {
        formStatus.style.color = "#f87171";
        formStatus.textContent =
          "Network error while sending. Please check your connection, disable any ad/script blocker for local testing, or email henryawene@gmail.com directly.";
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
