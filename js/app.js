/**
 * Shared Navigation, Theme Switcher, Resume Modal & Toast Utility
 */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  /* Toast Notification */
  function ensureToastContainer() {
    let el = document.querySelector(".toast-container");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast-container";
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  }

  window.showToast = function (message) {
    const container = ensureToastContainer();
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="text-accent">✓</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 180ms ease";
      setTimeout(() => toast.remove(), 200);
    }, 2600);
  };

  /* Theme Switcher (Dark / Light) */
  let currentTheme = localStorage.getItem("portfolio_theme") === "light" ? "light" : "dark";
  function applyTheme(theme) {
    currentTheme = theme;
    if (theme === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("portfolio_theme", theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = theme === "light" ? "☾ Dark" : "☀ Light";
  }

  /* Copy Email & Phone */
  window.copyEmail = function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(DATA.profile.email).then(() => {
        window.showToast(`Copied ${DATA.profile.email}`);
      });
    } else {
      window.showToast(DATA.profile.email);
    }
  };

  window.copyPhone = function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(DATA.profile.phone).then(() => {
        window.showToast(`Copied ${DATA.profile.phone}`);
      });
    } else {
      window.showToast(DATA.profile.phone);
    }
  };

  /* Resume Modal */
  window.openResumeModal = function () {
    document.getElementById("resumeModalBackdrop").classList.add("open");
  };
  window.closeResumeModal = function () {
    document.getElementById("resumeModalBackdrop").classList.remove("open");
  };

  function renderChrome() {
    const headerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand">
            <span class="brand-mark">${DATA.profile.initials}</span>
            <span>${DATA.profile.shortName}</span>
          </a>

          <nav aria-label="Main Navigation">
            <ul class="nav-links" id="primaryNav">
              ${DATA.pages.map(p => `
                <li>
                  <a href="${p.url}" class="${currentFile === p.url ? "active" : ""}" ${currentFile === p.url ? 'aria-current="page"' : ""}>
                    ${p.title}
                  </a>
                </li>
              `).join("")}
            </ul>
          </nav>

          <div class="header-actions">
            <button id="themeToggleBtn" class="icon-btn" aria-label="Toggle color theme"></button>
            <button id="mobileMenuBtn" class="icon-btn mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false">☰</button>
          </div>
        </div>
      </header>
    `;
    document.body.insertAdjacentHTML("afterbegin", headerHTML);

    const footerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <div>
            <strong>${DATA.profile.fullName}</strong> · ${DATA.profile.location}
          </div>
          <nav class="footer-nav" aria-label="Footer Navigation">
            ${DATA.pages.map(p => `<a href="${p.url}">${p.title}</a>`).join("")}
            <a href="mailto:${DATA.profile.email}">${DATA.profile.email}</a>
          </nav>
        </div>
      </footer>

      <div class="modal-backdrop" id="resumeModalBackdrop" role="dialog" aria-modal="true" aria-label="Resume Preview">
        <div class="modal-panel">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:18px;">
            <div>
              <span class="badge">Internship Resume Summary</span>
              <h2 style="margin-top:8px;">${DATA.profile.fullName}</h2>
              <p class="text-muted">${DATA.profile.headline} · ${DATA.profile.location}</p>
            </div>
            <button class="icon-btn" onclick="window.closeResumeModal()" aria-label="Close">✕</button>
          </div>
          <div class="grid-2" style="margin-bottom:16px;">
            <div class="card" style="padding:14px;">
              <h4 class="text-accent">Contact</h4>
              <p style="font-size:0.88rem;margin-top:6px;">${DATA.profile.email}</p>
              <p style="font-size:0.88rem;margin-top:2px;">${DATA.profile.phone}</p>
              <p class="text-muted" style="font-size:0.84rem;margin-top:2px;">${DATA.profile.location}</p>
            </div>
            <div class="card" style="padding:14px;">
              <h4 class="text-accent">Education</h4>
              <p style="font-size:0.88rem;font-weight:600;margin-top:6px;">${DATA.profile.university}</p>
              <p class="text-muted" style="font-size:0.82rem;">${DATA.profile.faculty}</p>
            </div>
          </div>
          <div class="card" style="padding:14px;margin-bottom:18px;">
            <h4 class="text-accent" style="margin-bottom:8px;">Selected Projects</h4>
            <ul style="padding-left:18px;font-size:0.88rem;color:var(--text-secondary);display:grid;gap:6px;">
              ${DATA.projects.slice(0, 4).map(p => `<li><strong style="color:var(--text-primary)">${p.title}</strong> — ${p.summary}</li>`).join("")}
            </ul>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-secondary" onclick="window.print()">Print / Save PDF</button>
            <a href="contact.html" class="btn btn-primary">Contact Me</a>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", footerHTML);

    applyTheme(currentTheme);

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", (e) => {
      const nav = document.getElementById("primaryNav");
      const open = nav.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", String(open));
    });

    document.getElementById("resumeModalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "resumeModalBackdrop") window.closeResumeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") window.closeResumeModal();
    });
  }

  document.addEventListener("DOMContentLoaded", renderChrome);
})();
