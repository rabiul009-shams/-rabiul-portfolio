/* Optional enhancements for the original green portfolio. */
(() => {
  "use strict";

  const root = document.documentElement;
  const suppliedContent = window.PORTFOLIO_CONTENT;
  const content = suppliedContent && typeof suppliedContent === "object" ? suppliedContent : {};
  const text = (value) => typeof value === "string" ? value.trim() : "";

  function safeHttpsUrl(value) {
    const candidate = text(value);
    if (!candidate) return "";
    try {
      const url = new URL(candidate);
      return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
    } catch (_) { return ""; }
  }

  function safeAssetPath(value) {
    const candidate = text(value);
    if (!candidate) return "";
    try {
      const decoded = decodeURIComponent(candidate);
      if (!decoded.startsWith("assets/") || /[\u0000-\u001f\u007f\\:?#]/.test(decoded)) return "";
      if (decoded.split("/").some((part) => part === ".." || part === ".")) return "";
      return candidate;
    } catch (_) { return ""; }
  }

  function validEmail(value) {
    const candidate = text(value);
    if (candidate.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidate)) return "";
    if (/your[_-]?email|@example\.(com|org|net)$/i.test(candidate)) return "";
    return candidate;
  }

  function initNavigation() {
    const button = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!button || !nav) return;
    const icon = button.querySelector("[data-menu-icon]");
    const plainTextButton = button.childElementCount === 0;

    function setOpen(open, restoreFocus = false) {
      nav.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      if (icon) icon.textContent = open ? "×" : "☰";
      else if (plainTextButton) button.textContent = open ? "×" : "☰";
      if (restoreFocus) button.focus({ preventScroll: true });
    }

    button.setAttribute("aria-controls", "primary-nav");
    setOpen(false);
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      setOpen(open);
      if (open) {
        const firstLink = nav.querySelector("a[href]");
        if (firstLink) firstLink.focus({ preventScroll: true });
      }
    });
    nav.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target && target.closest("a[href]");
      if (!link) return;
      setOpen(false);
      const href = link.getAttribute("href") || "";
      const section = href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
      if (section) {
        if (!section.hasAttribute("tabindex")) section.setAttribute("tabindex", "-1");
        section.focus({ preventScroll: true });
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") setOpen(false, true);
    });
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !button.contains(event.target)) setOpen(false);
    });
    window.addEventListener("resize", () => {
      if (window.getComputedStyle(button).display === "none") setOpen(false);
    }, { passive: true });
    button.hidden = false;
  }

  function initGlow() {
    const button = document.getElementById("glow-toggle");
    if (!button) return;
    const storageKey = "rabiul-portfolio-green-glow";
    let enabled = !document.body.classList.contains("glow-off");
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === "on" || saved === "off") enabled = saved === "on";
    } catch (_) { /* Glow still works without local storage. */ }

    function apply(nextEnabled) {
      enabled = nextEnabled;
      document.body.classList.toggle("glow-off", !enabled);
      button.setAttribute("aria-label", "Portrait glow");
      button.setAttribute("aria-pressed", String(enabled));
      button.title = enabled ? "Turn off portrait glow" : "Turn on portrait glow";
    }
    apply(enabled);
    button.addEventListener("click", () => {
      apply(!enabled);
      try { window.localStorage.setItem(storageKey, enabled ? "on" : "off"); }
      catch (_) { /* The state still applies to this visit. */ }
    });
    button.hidden = false;
  }

  function initSoftwareFilters() {
    const grid = document.getElementById("software-grid");
    const filters = document.getElementById("software-filters");
    if (!grid || !filters) return;
    const cards = Array.from(grid.querySelectorAll(".software-card[data-tool-category]"));
    const buttons = Array.from(filters.querySelectorAll("button[data-tool-filter]"));
    const count = document.getElementById("tool-count");
    const status = document.getElementById("tools-status");
    if (!cards.length || !buttons.length) return;

    function applyFilter(selected, announce = false) {
      let visibleCount = 0;
      for (const card of cards) {
        const categories = text(card.dataset.toolCategory).split(/\s+/);
        card.hidden = selected !== "all" && !categories.includes(selected);
        if (!card.hidden) visibleCount += 1;
      }
      for (const button of buttons) {
        const active = button.dataset.toolFilter === selected;
        button.setAttribute("aria-pressed", String(active));
        button.classList.toggle("is-active", active);
      }
      const label = `${visibleCount} ${visibleCount === 1 ? "tool" : "tools"}`;
      if (count) count.textContent = label;
      if (status && announce) status.textContent = `Showing ${label}.`;
    }
    for (const button of buttons) {
      button.setAttribute("aria-controls", "software-grid");
      button.addEventListener("click", () => applyFilter(button.dataset.toolFilter || "all", true));
    }
    applyFilter("all");
    filters.hidden = false;
  }

  function renderSocialProfiles() {
    // Static cards remain available if the editable config did not load.
    if (!Array.isArray(content.socials)) return 0;
    const profiles = content.socials.filter((item) => item && typeof item === "object")
      .map((item) => ({ label: text(item.label), url: safeHttpsUrl(item.url) }))
      .filter((item) => item.label);
    const marks = new Map([
      ["linkedin", "in"], ["github", "GH"], ["behance", "Be"],
      ["artstation", "A"], ["youtube", "YT"], ["instagram", "IG"]
    ]);
    for (const id of ["social-links", "contact-social-links"]) {
      const container = document.getElementById(id);
      if (!container) continue;
      container.replaceChildren();
      for (const profile of profiles) {
        const card = document.createElement(profile.url ? "a" : "div");
        card.className = `social-link ${profile.url ? "is-ready" : "is-pending"}`;
        if (profile.url) {
          card.href = profile.url;
          card.target = "_blank";
          card.rel = "noopener noreferrer";
          card.setAttribute("aria-label", `${profile.label} (opens in a new tab)`);
        }
        const icon = document.createElement("span");
        icon.className = "social-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = marks.get(profile.label.toLowerCase().replace(/[\s_-]/g, ""))
          || profile.label.slice(0, 2).toUpperCase();
        const copy = document.createElement("span");
        copy.className = "social-copy";
        const name = document.createElement("span");
        name.className = "social-name";
        name.textContent = profile.label;
        const state = document.createElement("span");
        state.className = "social-state";
        state.textContent = profile.url ? "View profile" : "Coming soon";
        const arrow = document.createElement("span");
        arrow.className = "social-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = profile.url ? "↗" : "";
        copy.append(name, state);
        card.append(icon, copy, arrow);
        container.appendChild(card);
      }
      container.hidden = profiles.length === 0;
    }
    return profiles.filter((profile) => profile.url).length;
  }

  function initContact() {
    const activeProfiles = renderSocialProfiles();
    const email = validEmail(content.email);
    const emailLink = document.getElementById("contact-email");
    const copyButton = document.getElementById("copy-email");
    const note = document.getElementById("contact-note");
    const status = document.getElementById("contact-status");
    if (emailLink) emailLink.hidden = !email;
    if (copyButton) copyButton.hidden = !email;
    if (note) note.hidden = Boolean(email) || activeProfiles > 0;
    if (!email || !emailLink) return;
    emailLink.href = `mailto:${encodeURIComponent(email).replace(/%40/g, "@")}`;
    emailLink.textContent = email;
    if (!copyButton) return;
    copyButton.addEventListener("click", async () => {
      copyButton.disabled = true;
      let copied = false;
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (_) { /* Use the local-file-compatible method below. */ }
      if (!copied) {
        const field = document.createElement("textarea");
        field.value = email;
        field.readOnly = true;
        field.setAttribute("aria-label", "Email address to copy");
        Object.assign(field.style, { position: "fixed", left: "0", top: "0", opacity: "0" });
        document.body.appendChild(field);
        field.select();
        try { copied = typeof document.execCommand === "function" && document.execCommand("copy"); }
        catch (_) { copied = false; }
        field.remove();
      }
      copyButton.disabled = false;
      if (copied) {
        copyButton.focus({ preventScroll: true });
        if (status) status.textContent = "Email address copied.";
        return;
      }
      emailLink.focus({ preventScroll: true });
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(emailLink);
        selection.removeAllRanges();
        selection.addRange(range);
        if (status) status.textContent = "Email selected. Use your device’s Copy command.";
      } else if (status) {
        status.textContent = "Please select the email address above and copy it.";
      }
    });
  }

  function initProjects() {
    const container = document.getElementById("additional-projects");
    if (!container || !Array.isArray(content.projects)) return;
    container.replaceChildren();
    for (const project of content.projects) {
      if (!project || typeof project !== "object") continue;
      const title = text(project.title);
      const imageUrl = safeHttpsUrl(project.image) || safeAssetPath(project.image);
      if (!title || !imageUrl) continue;
      const card = document.createElement("article");
      card.className = "project-card custom-project";
      const image = document.createElement("img");
      image.className = "project-image";
      image.src = imageUrl;
      image.alt = text(project.imageAlt) || title;
      image.loading = "lazy";
      image.decoding = "async";
      const body = document.createElement("div");
      body.className = "project-body";
      if (text(project.category)) {
        const category = document.createElement("p");
        category.className = "project-category";
        category.textContent = text(project.category);
        body.appendChild(category);
      }
      const heading = document.createElement("h3");
      heading.className = "project-title";
      heading.textContent = title;
      body.appendChild(heading);
      if (text(project.summary)) {
        const summary = document.createElement("p");
        summary.className = "project-summary";
        summary.textContent = text(project.summary);
        body.appendChild(summary);
      }
      const url = safeHttpsUrl(project.url);
      if (url) {
        const link = document.createElement("a");
        link.className = "project-link";
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View project";
        link.setAttribute("aria-label", `View ${title} (opens in a new tab)`);
        body.appendChild(link);
      }
      card.append(image, body);
      container.appendChild(card);
    }
    container.hidden = container.childElementCount === 0;
  }

  function init() {
    root.classList.add("js");
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    initNavigation();
    initGlow();
    initSoftwareFilters();
    initContact();
    initProjects();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
