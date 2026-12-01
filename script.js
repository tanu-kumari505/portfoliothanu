// =========================================================
// THEME TOGGLE (persisted in localStorage)
// =========================================================
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

// =========================================================
// MOBILE NAVIGATION
// =========================================================
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navLinkItems = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// =========================================================
// SCROLL PROGRESS & ACTIVE NAV LINK
// =========================================================
const scrollProgress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("main section[id]");

function handleScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  let currentId = "";
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (scrollTop >= top) {
      currentId = section.getAttribute("id");
    }
  });

  navLinkItems.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// =========================================================
// PROJECT FILTERING
// =========================================================
const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// =========================================================
// CERTIFICATE FILTERING
// =========================================================
const certFilterButtons = document.querySelectorAll(".cert-filter-btn[data-cert-filter]");
const certCards = document.querySelectorAll(".cert-card");

certFilterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    certFilterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const issuer = btn.dataset.certFilter;
    certCards.forEach((card) => {
      const matches = issuer === "all" || card.dataset.issuer === issuer;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// =========================================================
// SCROLL REVEAL ANIMATION
// =========================================================
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

// =========================================================
// CONTACT FORM FEEDBACK
// =========================================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in all fields before sending.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:Tanu3660@gmail.com?subject=${subject}&body=${body}`;

  formStatus.textContent = `Thanks, ${name}! Opening your email client for Tanu3660@gmail.com.`;
  contactForm.reset();
});

// =========================================================
// RESEARCH FINDINGS MODAL
// =========================================================
const openResearchModalBtn = document.getElementById("openResearchModal");
const closeResearchModalBtn = document.getElementById("closeResearchModal");
const researchModal = document.getElementById("researchModal");

function closeResearchModal() {
  if (researchModal) {
    researchModal.hidden = true;
    document.body.style.overflow = "";
  }
}

if (openResearchModalBtn && researchModal) {
  openResearchModalBtn.addEventListener("click", () => {
    researchModal.hidden = false;
    document.body.style.overflow = "hidden";
  });
}

if (closeResearchModalBtn) {
  closeResearchModalBtn.addEventListener("click", closeResearchModal);
}

if (researchModal) {
  researchModal.addEventListener("click", (e) => {
    if (e.target === researchModal) {
      closeResearchModal();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && researchModal && !researchModal.hidden) {
    closeResearchModal();
  }
});

// =========================================================
// FOOTER YEAR
// =========================================================
document.getElementById("year").textContent = String(new Date().getFullYear());
