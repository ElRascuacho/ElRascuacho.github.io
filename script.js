(function () {
  "use strict";

  // 1. Theme Toggle (light / dark with localStorage persistence)
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (sunIcon) sunIcon.style.display = "none";
      if (moonIcon) moonIcon.style.display = "block";
    } else {
      root.removeAttribute("data-theme");
      if (sunIcon) sunIcon.style.display = "block";
      if (moonIcon) moonIcon.style.display = "none";
    }
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  }

  // 2. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNavLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mobileDrawer.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Project Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");

      projectCards.forEach(function (card) {
        const categories = (card.getAttribute("data-categories") || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // 4. Copy GitHub handle button
  const copyHandleBtn = document.getElementById("copy-handle-btn");
  if (copyHandleBtn) {
    copyHandleBtn.addEventListener("click", function () {
      const handle = copyHandleBtn.getAttribute("data-handle") || "@ElRascuacho";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(handle).then(function () {
          const originalText = copyHandleBtn.textContent;
          copyHandleBtn.textContent = "Copiado: " + handle;
          setTimeout(function () {
            copyHandleBtn.textContent = originalText;
          }, 2000);
        });
      }
    });
  }

  // 5. Scroll Reveal
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // 6. Interactive DevOps Delivery Pipeline
  const pipelineData = {
    vps: {
      desc: "Aprovisionamiento y administración de servidores VPS autohospedados con Dokploy, despliegue de contenedores, reverse proxy, SSL automático y monitoreo continuo.",
      tools: ["VPS Autohospedados", "Dokploy", "Docker", "CI/CD", "SSL / Reverse Proxy"],
    },
    cloud: {
      desc: "Arquitectura y operación en la nube combinando Amazon Web Services y Google Cloud, protegidos y acelerados en el borde con Cloudflare (DNS, caché, túneles y seguridad).",
      tools: ["Cloudflare", "Amazon Web Services", "Google Cloud", "CloudFront", "DNS & Edge"],
    },
    stores: {
      desc: "Gestión integral de lanzamientos móviles: firma de builds, gestión de certificados, pruebas internas y publicación oficial en Google Play Console y App Store Connect.",
      tools: ["Google Play Console", "App Store Connect", "Release Management", "TestFlight"],
    },
  };

  const pipelineButtons = document.querySelectorAll(".pipeline-step-btn");
  const pipelineDesc = document.getElementById("pipeline-detail-desc");
  const pipelineTools = document.getElementById("pipeline-tools");

  pipelineButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const stage = btn.getAttribute("data-stage");
      const data = pipelineData[stage];
      if (!data) return;

      pipelineButtons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      if (pipelineDesc) {
        pipelineDesc.textContent = data.desc;
      }
      if (pipelineTools) {
        pipelineTools.innerHTML = data.tools
          .map(function (t) {
            return '<span class="pipeline-tool">' + t + "</span>";
          })
          .join("");
      }
    });
  });

  // 7. Dynamic footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
