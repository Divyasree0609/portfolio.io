/* ==========================================================================
   Divya Sree J — Portfolio Interactions
   ========================================================================== */
(function () {
  "use strict";

  const ROLES = [
    "AI/ML Engineer",
    "Data Enthusiast",
    "Full-Stack Developer",
  ];

  /* 1. Dark / Light Theme Toggle */
  function initTheme() {
    const root = document.documentElement;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const saved = localStorage.getItem("portfolio-theme");
    const initial = saved === "light" || saved === "dark" ? saved : "dark";

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      if (themeMeta) {
        themeMeta.setAttribute("content", theme === "light" ? "#f8fafc" : "#09090f");
      }
    }

    applyTheme(initial);

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        localStorage.setItem("portfolio-theme", next);
      });
    }
  }

  /* 2. Mobile Hamburger Drawer */
  function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    }

    btn.addEventListener("click", () => {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  /* 3. Hero Typing Animation */
  function initTypingAnimation() {
    const target = document.getElementById("typed-role");
    if (!target) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      target.textContent = ROLES[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = ROLES[0].length;
    let deleting = true;

    function tick() {
      const current = ROLES[roleIdx];

      if (deleting) {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % ROLES.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 45);
      } else {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 75);
      }
    }

    setTimeout(tick, 1800);
  }

  /* 4. Scroll Progress Bar & Active Nav Link Highlighting */
  function initScrollTracking() {
    const progressBar = document.getElementById("scroll-progress");
    const navLinks = document.querySelectorAll("[data-nav]");
    const sections = Array.from(
      document.querySelectorAll("main section[id]")
    );

    function updateProgress() {
      if (!progressBar) return;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }

    function updateActiveSection() {
      const offset = window.scrollY + 130;
      let activeId = "";

      for (const section of sections) {
        if (section.offsetTop <= offset) {
          activeId = section.id;
        }
      }

      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("data-nav") === activeId;
        link.classList.toggle("is-active", isMatch);
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        updateProgress();
        updateActiveSection();
      },
      { passive: true }
    );

    updateProgress();
    updateActiveSection();
  }

  /* 5. Scroll Fade-In Animations (IntersectionObserver + Hash-Jump Safety) */
  function initRevealObserver() {
    const elements = Array.from(document.querySelectorAll(".reveal"));

    function revealInOrAboveViewport() {
      const triggerBottom = window.innerHeight + 40;
      elements.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerBottom) {
          el.classList.add("is-visible");
        }
      });
    }

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));

    // Reveal immediately on initial load (including #hash URLs), hash changes, and fast jumps
    revealInOrAboveViewport();
    window.addEventListener("load", revealInOrAboveViewport);
    window.addEventListener("hashchange", () => {
      requestAnimationFrame(revealInOrAboveViewport);
    });
    window.addEventListener("scroll", revealInOrAboveViewport, { passive: true });
  }

  /* 6. Filterable Projects Grid */
  function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");

        cards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          const show = filter === "all" || categories.includes(filter);
          card.hidden = !show;
          if (show) card.classList.add("is-visible");
        });
      });
    });
  }

  /* 7. Placeholder Project Link Handler */
  function initPlaceholderLinks() {
    const toast = document.getElementById("toast");
    let toastTimer = null;

    function showToast(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.hidden = true;
      }, 3000);
    }

    document.querySelectorAll(".project-link").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (link.getAttribute("href") === "#") {
          event.preventDefault();
          showToast("Placeholder link — update this href in index.html with your repository or live demo URL.");
        }
      });
    });
  }

  /* 8. Contact Form (Formspree + mailto fallback) */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const action = form.getAttribute("action") || "";
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      if (action.includes("YOUR_FORMSPREE_ID")) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        window.location.href = `mailto:dsree3947@gmail.com?subject=${subject}&body=${body}`;
        status.textContent =
          "Opening your email client. (Tip: Add your Formspree ID in index.html for instant web form delivery.)";
        return;
      }

      const submitBtn = document.getElementById("submit-btn");
      submitBtn.disabled = true;
      status.textContent = "Sending message...";

      try {
        const response = await fetch(action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (response.ok) {
          form.reset();
          status.textContent = "Thanks for reaching out! Your message has been sent.";
        } else {
          status.textContent = "Unable to send right now. Please email dsree3947@gmail.com directly.";
        }
      } catch {
        status.textContent = "Network error. Please email dsree3947@gmail.com directly.";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  /* 9. Footer Copyright Year */
  function initFooterYear() {
    const yearNode = document.getElementById("footer-year");
    if (yearNode) {
      yearNode.textContent = String(new Date().getFullYear());
    }
  }

  initTheme();
  initMobileMenu();
  initTypingAnimation();
  initScrollTracking();
  initRevealObserver();
  initProjectFilters();
  initPlaceholderLinks();
  initContactForm();
  initFooterYear();
})();
