/* ==========================================================================
   app.js — renders content.js into index.html and handles interactions.
   You do not need to edit this file to update the homepage.
   ========================================================================== */
(function () {
  "use strict";

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalize(value) {
    return String(value == null ? "" : value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function plural(count, singular, pluralForm) {
    return count + " " + (count === 1 ? singular : (pluralForm || singular + "s"));
  }

  const SITE_DATA = typeof SITE !== "undefined" ? SITE : window.SITE;

  /* ---------------------------------------------------------------------
     Graceful fallback if content.js has a syntax error or is missing
     --------------------------------------------------------------------- */
  if (!SITE_DATA || !Array.isArray(SITE_DATA.publications)) {
    document.documentElement.classList.remove("js");
    const list = $("#pub-list");
    if (list) {
      list.innerHTML =
        '<div class="pub-empty" role="alert"><p class="pub-empty-title">Publication data could not be loaded.</p>' +
        '<p class="pub-empty-text">Please check <code>content.js</code> for a missing comma, quote, or bracket.</p></div>';
    }
    console.error("SITE data is missing or invalid. Check content.js for a syntax error.");
    return;
  }

  const profile = SITE_DATA.profile || {};
  const publications = SITE_DATA.publications.slice();
  const researchThemes = Array.isArray(SITE_DATA.researchThemes) ? SITE_DATA.researchThemes : [];
  const researchIntro = Array.isArray(SITE_DATA.researchIntro) ? SITE_DATA.researchIntro : [];
  const researchKeywords = Array.isArray(SITE_DATA.researchKeywords) ? SITE_DATA.researchKeywords : [];

  /* ---------------------------------------------------------------------
     Citation counts (OpenAlex, refreshed live on page load; snapshot fallback)
     --------------------------------------------------------------------- */
  const CITATION_CACHE_KEY = "yw-citation-counts-v1";
  const CITATION_CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours
  let citationCounts = {};
  let citationUpdated = "";
  let citationReady = false;

  function doiKey(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
      .replace(/^doi:\s*/i, "");
  }

  /* ---------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  function paperUrl(paper) {
    if (paper.url && String(paper.url).trim()) return String(paper.url).trim();
    const doi = String(paper.doi || "").trim();
    if (!doi) return "";
    if (/^https?:\/\//i.test(doi)) return doi;
    return "https://doi.org/" + encodeURI(doi);
  }

  function hasTag(paper, tag) {
    return Array.isArray(paper.tags) && paper.tags.some((t) => normalize(t) === normalize(tag));
  }

  function externalLinkAttrs() {
    return ' target="_blank" rel="noopener noreferrer"';
  }

  const arrowUpRight =
    '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">' +
    '<path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------------------------------------------------------------------
     Profile + research
     --------------------------------------------------------------------- */
  function renderProfile() {
    const name = profile.name || "Yunhu Wang";
    const brandName = $("#brand-name");
    const heroName = $("#hero-name");
    if (brandName) brandName.textContent = name;
    if (heroName) heroName.textContent = name;

    const dept = $("#profile-dept");
    if (dept) dept.textContent = profile.department || "";

    const role = $("#profile-role");
    if (role) role.textContent = profile.role || "";

    const tagline = $("#profile-tagline");
    if (tagline) tagline.textContent = profile.tagline || "";

    const email = String(profile.email || "").trim();
    const emailLink = $("#contact-email");
    if (emailLink) {
      emailLink.textContent = email;
      emailLink.setAttribute("href", "mailto:" + email);
    }
    const copyBtn = $("#copy-email");
    if (copyBtn) copyBtn.dataset.email = email;

    const affil = $("#contact-affil");
    if (affil) {
      const lines = [];
      String(profile.department || "").split(/,\s*/).forEach((part) => {
        if (part.trim()) lines.push(esc(part.trim()));
      });
      if (profile.location) lines.push(esc(profile.location));
      affil.innerHTML = lines.join("<br>");
    }

    const updated = $("#last-updated");
    if (updated) updated.textContent = profile.lastUpdated || "";
    const year = $("#footer-year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function renderResearch() {
    const copy = $("#research-copy");
    if (copy) {
      copy.innerHTML = researchIntro.map((paragraph) => "<p>" + esc(paragraph) + "</p>").join("");
    }

    const keywords = $("#research-keywords");
    if (keywords) {
      keywords.innerHTML = researchKeywords.map((word) => "<li>" + esc(word) + "</li>").join("");
    }

    const themes = $("#theme-list");
    if (themes) {
      themes.innerHTML = researchThemes
        .map((theme, index) => {
          const num = String(index + 1).padStart(2, "0");
          const title = theme.title || "";
          const description = theme.description || "";
          return (
            '<li class="theme">' +
              '<span class="theme-num" aria-hidden="true">' + num + "</span>" +
              "<div>" +
                '<h3 class="theme-title">' + esc(title) + "</h3>" +
                '<p class="theme-desc">' + esc(description) + "</p>" +
              "</div>" +
            "</li>"
          );
        })
        .join("");
    }
  }

  /* ---------------------------------------------------------------------
     Stats
     --------------------------------------------------------------------- */
  const citedCount = publications.filter((p) => hasTag(p, "ESI Highly Cited")).length;
  const chineseCount = publications.filter((p) => hasTag(p, "In Chinese")).length;
  const years = publications
    .map((p) => Number(p.year))
    .filter((y) => Number.isFinite(y));

  function renderStats() {
    const total = publications.length;
    const journalCount = new Set(publications.map((p) => p.journal).filter(Boolean)).size;
    const minYear = years.length ? Math.min.apply(null, years) : null;
    const maxYear = years.length ? Math.max.apply(null, years) : null;
    const span = minYear != null ? minYear + "–" + maxYear : "";

    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(text);
    };
    set("stat-papers", total);
    set("stat-journals", journalCount);
    set("stat-cited", citedCount);
    set("stat-span", span);
    set("pub-span-title", span ? span + "." : "");
    set("count-all", total);
    set("count-cited", citedCount);
    set("count-chinese", chineseCount);
  }

  /* ---------------------------------------------------------------------
     Publications
     --------------------------------------------------------------------- */
  const state = { query: "", filter: "all" };

  // Precompute a searchable, accent-insensitive string for each paper.
  const indexed = publications.map((paper) => ({
    paper,
    search: normalize(
      [
        paper.title,
        paper.authors,
        paper.journal,
        paper.details,
        paper.year,
        (Array.isArray(paper.tags) ? paper.tags.join(" ") : ""),
        paper.doi || ""
      ].join(" ")
    )
  }));

  function matchesFilter(paper) {
    if (state.filter === "cited") return hasTag(paper, "ESI Highly Cited");
    if (state.filter === "chinese") return hasTag(paper, "In Chinese");
    return true;
  }

  function matchesQuery(item) {
    const tokens = normalize(state.query).trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    return tokens.every((token) => item.search.indexOf(token) !== -1);
  }

  function renderAuthors(authors, name) {
    const authorText = String(authors || "");
    if (!name || authorText.indexOf(name) === -1) return esc(authorText);
    return authorText
      .split(name)
      .map(esc)
      .join("<strong>" + esc(name) + "</strong>");
  }

  function renderCitations(paper) {
    const key = doiKey(paper.doi);
    const raw = key && Object.prototype.hasOwnProperty.call(citationCounts, key)
      ? citationCounts[key]
      : null;
    const count = raw != null && Number.isFinite(Number(raw)) ? Number(raw) : null;

    if (count != null) {
      return (
        '<p class="pub-citations" title="Citation count from OpenAlex">' +
          '<span class="pub-citations-label">Citations</span> ' +
          '<strong class="pub-citations-num">' + esc(count) + "</strong>" +
          '<span class="pub-citations-src"> · OpenAlex</span>' +
        "</p>"
      );
    }
    return (
      '<p class="pub-citations pub-citations--na" title="No DOI or open citation record available">' +
        '<span class="pub-citations-label">Citations</span> n/a' +
      "</p>"
    );
  }

  function renderPaper(paper, index) {
    const url = paperUrl(paper);
    const title = String(paper.title || "Untitled");
    const id = "pub-" + (paper.id || String(index + 1).padStart(3, "0"));
    const titleId = id + "-title";
    const titleHtml = url
      ? '<a href="' + esc(url) + '"' + externalLinkAttrs() + ">" + esc(title) + "</a>"
      : esc(title);

    const tags = Array.isArray(paper.tags) ? paper.tags.filter(Boolean) : [];
    const tagsHtml = tags.length
      ? '<div class="pub-tags">' +
        tags
          .map((tag) => {
            const cls = /cited/i.test(tag) ? "pub-tag--cited" : "pub-tag--plain";
            return '<span class="pub-tag ' + cls + '">' + esc(tag) + "</span>";
          })
          .join("") +
        "</div>"
      : "";

    const linkHtml = url
      ? '<a class="pub-link" href="' + esc(url) + '"' + externalLinkAttrs() + ">View paper " + arrowUpRight + "</a>"
      : "";

    const authors = paper.authors
      ? '<p class="pub-authors">' + renderAuthors(paper.authors, profile.name || "Yunhu Wang") + "</p>"
      : "";
    const venue = paper.journal
      ? '<p class="pub-venue"><em>' + esc(paper.journal) + "</em>" +
        (paper.details ? ", " + esc(paper.details) : "") +
        "</p>"
      : "";

    const citationsHtml = citationReady ? renderCitations(paper) : "";

    return (
      '<article class="pub" id="' + esc(id) + '" aria-labelledby="' + esc(titleId) + '">' +
        '<div class="pub-main">' +
          '<h3 class="pub-title" id="' + esc(titleId) + '">' + titleHtml + "</h3>" +
          authors +
          venue +
          citationsHtml +
        "</div>" +
        '<div class="pub-side">' +
          linkHtml +
          tagsHtml +
        "</div>" +
      "</article>"
    );
  }

  function renderPublications() {
    const listEl = $("#pub-list");
    const emptyEl = $("#pub-empty");
    const statusEl = $("#pub-status");
    if (!listEl) return;

    const filtered = indexed.filter((item) => matchesFilter(item.paper) && matchesQuery(item));
    const withIndex = filtered.map((item) => ({ paper: item.paper, originalIndex: indexed.indexOf(item) }));

    // Group by year, newest first; preserve the order inside each year.
    const groups = new Map();
    withIndex.forEach((entry) => {
      const year = entry.paper.year != null ? String(entry.paper.year) : "Other";
      if (!groups.has(year)) groups.set(year, []);
      groups.get(year).push(entry);
    });
    const groupYears = Array.from(groups.keys()).sort((a, b) => {
      const na = Number(a);
      const nb = Number(b);
      if (Number.isFinite(na) && Number.isFinite(nb)) return nb - na;
      return b.localeCompare(a);
    });

    const html = groupYears
      .map((year) => {
        const entries = groups.get(year);
        return (
          '<section class="year-group" aria-label="Publications from ' + esc(year) + '">' +
            '<div class="year-label">' +
              '<span class="year-num">' + esc(year) + "</span>" +
              '<span class="year-count">' + esc(plural(entries.length, "paper")) + "</span>" +
            "</div>" +
            '<div class="year-pubs">' +
              entries.map((entry) => renderPaper(entry.paper, entry.originalIndex)).join("") +
            "</div>" +
          "</section>"
        );
      })
      .join("");

    listEl.innerHTML = html;

    const total = publications.length;
    const shown = filtered.length;
    const isFiltered = Boolean(state.query.trim()) || state.filter !== "all";

    if (emptyEl) emptyEl.hidden = shown !== 0;
    listEl.hidden = shown === 0;

    if (statusEl) {
      if (!isFiltered) {
        statusEl.textContent = "Showing all " + plural(total, "publication");
      } else if (shown === 0) {
        statusEl.textContent = "No publications found";
      } else {
        statusEl.textContent = "Showing " + shown + " of " + plural(total, "publication");
      }
    }
  }

  function bindPublications() {
    const input = $("#pub-search");
    const field = input ? input.closest(".search-field") : null;
    const clearBtn = $("#search-clear");
    const filterBtns = $$(".filter-btn");
    const resetBtn = $("#pub-reset");

    function syncSearchUI() {
      const hasQuery = Boolean(state.query);
      if (clearBtn) clearBtn.hidden = !hasQuery;
      if (field) field.classList.toggle("has-query", hasQuery);
    }

    function applyFilter(name) {
      state.filter = name;
      filterBtns.forEach((btn) => {
        const active = btn.dataset.filter === name;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value;
        syncSearchUI();
        renderPublications();
      });

      input.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && input.value) {
          event.preventDefault();
          clearSearch(true);
        }
      });
    }

    function clearSearch(focusInput) {
      state.query = "";
      if (input) {
        input.value = "";
        if (focusInput) input.focus();
      }
      syncSearchUI();
      renderPublications();
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        clearSearch(true);
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        applyFilter(btn.dataset.filter || "all");
        renderPublications();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.query = "";
        if (input) input.value = "";
        syncSearchUI();
        applyFilter("all");
        renderPublications();
        if (input) input.focus();
      });
    }

    // Press "/" anywhere to jump to the search box.
    document.addEventListener("keydown", function (event) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (target && target.isContentEditable)) return;
      if (!input) return;
      event.preventDefault();
      input.focus();
      input.select();
    });

    applyFilter("all");
    syncSearchUI();
    renderPublications();
  }

  /* ---------------------------------------------------------------------
     Header, scrollspy, reveal animations
     --------------------------------------------------------------------- */
  function bindHeader() {
    const header = $("#site-header");
    if (!header) return;
    let ticking = false;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function bindScrollSpy() {
    const navLinks = $$(".site-nav a[data-nav]");
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.nav))
      .filter(Boolean);
    if (!navLinks.length || !sections.length) return;

    function setActive(id) {
      navLinks.forEach((link) => {
        const active = link.dataset.nav === id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    let ticking = false;

    function update() {
      ticking = false;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
      let current = "";

      if (atBottom) {
        current = sections[sections.length - 1].id;
      } else {
        const header = $("#site-header");
        const headerH = header ? header.offsetHeight : 0;
        const probeY = window.scrollY + headerH + window.innerHeight * 0.3;
        sections.forEach((section) => {
          const top = section.getBoundingClientRect().top + window.scrollY;
          if (top <= probeY) current = section.id;
        });
      }
      setActive(current);
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  function bindReveal() {
    const elements = $$(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));

    // Safety net: never leave content hidden if something goes wrong.
    window.setTimeout(function () {
      elements.forEach((el) => el.classList.add("is-visible"));
    }, 2500);
  }

  /* ---------------------------------------------------------------------
     Copy email
     --------------------------------------------------------------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => legacyCopy(text)
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.left = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, area.value.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (error) {
      return false;
    }
  }

  function selectEmailText() {
    const el = $("#contact-email");
    if (!el || !window.getSelection) return;
    try {
      const range = document.createRange();
      range.selectNodeContents(el);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    } catch (error) {
      /* selection is a convenience only */
    }
  }

  function bindCopyEmail() {
    const btn = $("#copy-email");
    const status = $("#copy-status");
    if (!btn) return;
    let resetTimer = null;
    const originalLabel = btn.textContent;

    btn.addEventListener("click", function () {
      const email = btn.dataset.email || profile.email || "";
      if (!email) return;

      copyText(email).then(function (ok) {
        window.clearTimeout(resetTimer);
        if (ok) {
          btn.textContent = "Copied";
          btn.classList.add("is-done");
          if (status) status.textContent = "Email address copied to clipboard.";
          resetTimer = window.setTimeout(function () {
            btn.textContent = originalLabel;
            btn.classList.remove("is-done");
            if (status) status.textContent = "";
          }, 2600);
        } else {
          btn.textContent = "Selected";
          selectEmailText();
          if (status) status.textContent = "Automatic copy is unavailable. The address is selected — press Ctrl+C to copy it.";
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     Citation loading (live OpenAlex API -> local cache -> daily snapshot)
     --------------------------------------------------------------------- */
  function updateCitationNote() {
    const note = $("#citation-note");
    if (!note) return;
    note.textContent =
      "Citation counts from OpenAlex · refreshed automatically on page load" +
      (citationUpdated ? " · " + citationUpdated : "") +
      ". Papers without a DOI have no open citation record.";
  }

  function applyCitationMap(map, updated) {
    if (!map || typeof map !== "object") return;
    const next = {};
    Object.keys(map).forEach(function (key) {
      const value = Number(map[key]);
      if (Number.isFinite(value) && value >= 0) next[doiKey(key)] = value;
    });
    citationCounts = next;
    citationUpdated = updated || "";
    citationReady = true;
    renderPublications();
    updateCitationNote();
  }

  function readCitationCache() {
    try {
      const raw = window.localStorage.getItem(CITATION_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.byDoi || !Number.isFinite(parsed.savedAt)) return null;
      if (Date.now() - parsed.savedAt > CITATION_CACHE_TTL) return null;
      return parsed;
    } catch (error) {
      return null;
    }
  }

  function writeCitationCache(byDoi) {
    try {
      window.localStorage.setItem(
        CITATION_CACHE_KEY,
        JSON.stringify({ byDoi: byDoi, savedAt: Date.now() })
      );
    } catch (error) {
      /* local storage is optional */
    }
  }

  function fetchOpenAlexCitations() {
    const dois = Array.from(
      new Set(publications.map(function (paper) { return doiKey(paper.doi); }).filter(Boolean))
    );
    if (!dois.length) return Promise.resolve(null);

    const chunks = [];
    for (let i = 0; i < dois.length; i += 50) chunks.push(dois.slice(i, i + 50));

    return Promise.all(
      chunks.map(function (chunk) {
        const filter = "doi:" + chunk.map(function (d) { return "https://doi.org/" + d; }).join("|");
        const url = "https://api.openalex.org/works?" +
          new URLSearchParams({ filter: filter, "per-page": "100", select: "doi,cited_by_count" });
        return fetch(url, { headers: { Accept: "application/json" } }).then(function (response) {
          if (!response.ok) throw new Error("OpenAlex HTTP " + response.status);
          return response.json();
        });
      })
    ).then(function (pages) {
      const map = {};
      pages.forEach(function (page) {
        (page.results || []).forEach(function (work) {
          const key = doiKey(work.doi);
          if (key && Number.isFinite(work.cited_by_count)) map[key] = work.cited_by_count;
        });
      });
      return map;
    });
  }

  function loadCitations() {
    const cached = readCitationCache();
    if (cached) applyCitationMap(cached.byDoi, "");

    return fetchOpenAlexCitations()
      .then(function (map) {
        if (map && Object.keys(map).length) {
          applyCitationMap(map, new Date().toISOString().slice(0, 10));
          writeCitationCache(map);
        }
      })
      .catch(function () {
        if (citationReady) return; // cached counts stay visible
        // Fallback to the daily generated snapshot committed in the repository.
        return fetch("citations.json", { cache: "no-store" })
          .then(function (response) {
            if (!response.ok) throw new Error("snapshot unavailable");
            return response.json();
          })
          .then(function (data) {
            applyCitationMap(data.byDoi, data.updated || "");
          })
          .catch(function () {
            /* keep the page usable without citation numbers */
          });
      });
  }

  /* ---------------------------------------------------------------------
     Init
     --------------------------------------------------------------------- */
  renderProfile();
  renderResearch();
  renderStats();
  bindPublications();
  bindHeader();
  bindScrollSpy();
  bindReveal();
  bindCopyEmail();
  loadCitations();
})();
