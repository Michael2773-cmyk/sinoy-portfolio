"use strict";

const CASE_DATA = {
  barangayinventory: {
    tag: "PHP · LARAVEL · MYSQL",
    title: "Barangay Inventory Management System",
    img: "jmpic4.PNG",
    desc: "Web-based resource and inventory tracking portal built with PHP, Laravel, and MySQL to manage barangay supplies, equipment borrowing and returns, stock level monitoring, and administrative reports.",
    metric: "LARAVEL · MYSQL",
    url: "https://github.com/johnmichaelsinoy"
  },
  traxis: {
    tag: "REACT · LARAVEL · MYSQL",
    title: "TRAXIS - Tractor Dispatch & IoT - GPS Telemetry",
    img: "jmpic5.PNG",
    desc: "Built for Davao del Sur sugarcane planters and the DMDDCPI Central Sugar motorpool. Supports payment-verified FCFS queue dispatch, mandatory pre-deployment safety inspections, GPS boundary shoelace area validation, and multi-factor fuel analytics.",
    metric: "REACT · LARAVEL · MYSQL",
    url: "https://traxiswebapp-production.up.railway.app/"
  }
};

/**
 * Subtle animated constellation canvas in deep dark blue.
 */
function initAmbientCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(58, Math.max(24, Math.floor((width * height) / 28000)));
    particles = Array.from({ length: targetCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.7,
      alpha: Math.random() * 0.45 + 0.2
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;
        const maxDist = 135;

        if (distSq < maxDist * maxDist) {
          const lineAlpha = (1 - Math.sqrt(distSq) / maxDist) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    rafId = window.requestAnimationFrame(draw);
  }

  resize();
  draw();

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      draw();
    }
  });
}

/**
 * Scroll progress bar and sticky header elevation.
 */
function initScrollChrome() {
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("site-header");

  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${pct}%`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 20);
    }
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

/**
 * Mobile navigation drawer toggle.
 */
function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  const icon = btn.querySelector(".material-symbols-outlined");

  function setOpen(open) {
    drawer.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    if (icon) {
      icon.textContent = open ? "close" : "menu";
    }
  }

  btn.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("is-open");
    setOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

/**
 * Mouse-tracking radial spotlight on glass cards.
 */
function initCardSpotlights() {
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

/**
 * Scroll-reveal observer for sections and cards.
 */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * Sync active state across top navigation, mobile drawer, and floating side rail.
 */
function initSectionNavSync() {
  const railLinks = document.querySelectorAll(".rail-link");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-drawer-links a");

  function setActive(targetId) {
    railLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.railTarget === targetId);
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      link.classList.toggle("is-active", href === `#${targetId}`);
    });
  }

  railLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (link.dataset.railTarget) setActive(link.dataset.railTarget);
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = (link.getAttribute("href") || "").replace("#", "");
      if (id) setActive(id);
    });
  });

  const sections = ["about", "services", "projects", "education", "process", "faq", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < 180) setActive("top");
    },
    { passive: true }
  );
}

/**
 * Case Study Preview Modal interactions.
 */
function initCaseModal() {
  const modal = document.getElementById("case-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const contactLink = document.getElementById("modal-contact-link");
  const visitLink = document.getElementById("modal-visit-link");
  const triggers = document.querySelectorAll("[data-case]");
  if (!modal) return;

  let lastFocused = null;

  function openModal(key) {
    const data = CASE_DATA[key];
    if (!data) return;

    lastFocused = document.activeElement;
    document.getElementById("modal-tag").textContent = data.tag;
    document.getElementById("modal-title").textContent = data.title;
    const img = document.getElementById("modal-img");
    img.src = data.img;
    img.alt = `${data.title} preview`;
    document.getElementById("modal-desc").textContent = data.desc;
    document.getElementById("modal-metric").textContent = data.metric;

    if (visitLink) {
      if (data.url) {
        visitLink.href = data.url;
        visitLink.style.display = "inline-flex";
      } else {
        visitLink.style.display = "none";
      }
    }

    modal.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (modal.classList.contains("is-hidden")) return;
    modal.classList.add("is-hidden");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.case));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (contactLink) contactLink.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

/**
 * FAQ Accordion interactions.
 */
function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");
  if (!triggers.length) return;

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const item = btn.closest(".faq-item");
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-icon");

      btn.setAttribute("aria-expanded", String(!expanded));
      if (item) item.dataset.open = String(!expanded);
      if (panel) panel.classList.toggle("is-hidden", expanded);
      if (icon) icon.textContent = expanded ? "add" : "remove";
    });
  });
}

/**
 * Copy-to-clipboard button and contact form submission.
 */
function initContactActions() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  const form = document.getElementById("inquiry-form");
  const status = document.getElementById("form-status");
  let copyTimer = null;

  if (copyBtn && copyLabel) {
    const email = "jmsinoy09@gmail.com";
    copyBtn.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      copyLabel.textContent = `Copied ${email}`;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyLabel.textContent = email;
      }, 2400);
    });
  }

  if (form && status) {
    const submitBtn = document.getElementById("inquiry-submit-btn");

    form.addEventListener("submit", async (e) => {
      status.classList.remove("is-success", "is-error");

      const formData = new FormData(form);
      const accessKey = String(formData.get("access_key") || "").trim();

      if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
        e.preventDefault();
        status.textContent = "Add your Web3Forms access key in code.html to enable email delivery.";
        status.classList.add("is-error");
        return;
      }

      // Allow native HTML form POST when opened directly via file:// in a browser
      if (window.location.protocol === "file:") {
        status.textContent = "Sending your message...";
        return;
      }

      e.preventDefault();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      status.textContent = "Sending your message...";

      try {
        const response = await fetch(form.action || "https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData
        });
        const result = await response.json();

        if (response.ok && result.success) {
          status.textContent = "Message sent — John Michael will reply within 24 hours.";
          status.classList.add("is-success");
          form.reset();
        } else {
          status.textContent = result.message || "Could not send message. Please email jmsinoy09@gmail.com directly.";
          status.classList.add("is-error");
        }
      } catch (_err) {
        status.textContent = "Unable to send from this page. Run via Live Server or email jmsinoy09@gmail.com directly.";
        status.classList.add("is-error");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send message";
        }
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initAmbientCanvas();
  initScrollChrome();
  initMobileMenu();
  initCardSpotlights();
  initScrollReveal();
  initSectionNavSync();
  initCaseModal();
  initFaqAccordion();
  initContactActions();
});
