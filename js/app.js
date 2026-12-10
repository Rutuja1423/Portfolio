(function () {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  const searchInput = document.getElementById("projectSearch");
  const techSelect = document.getElementById("techFilter");
  const sortSelect = document.getElementById("sortSelect");
  const categoryPills = document.getElementById("categoryPills");
  const projectsGrid = document.getElementById("projectsGrid");
  const resultsCount = document.getElementById("resultsCount");
  const emptyState = document.getElementById("emptyState");
  const resetBtn = document.getElementById("resetFiltersBtn");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const navProjectCount = document.getElementById("navProjectCount");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  if (navProjectCount) {
    navProjectCount.textContent = String(projects.length);
  }

  // Mobile nav toggle
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const orderedCategories = [
    "All",
    "Data Analytics",
    "SQL",
    "Power BI",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Statistics",
    "Forecasting",
    "Business Analytics",
    "Computer Vision"
  ];

  let activeCategory = "All";
  let activeTech = "all";
  let searchQuery = "";
  let sortMode = "featured";

  function detailUrl(slug) {
    return window.location.protocol === "file:"
      ? `projects/${slug}/index.html`
      : `projects/${slug}/`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Normalize technology names for clean dropdown filtering
  function getNormalizedTools(project) {
    return project.tools || [];
  }

  function populateTechFilter() {
    const counts = new Map();
    projects.forEach((p) => {
      getNormalizedTools(p).forEach((t) => {
        counts.set(t, (counts.get(t) || 0) + 1);
      });
    });
    const sorted = Array.from(counts.entries()).sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return a[0].localeCompare(b[0]);
    });
    sorted.forEach(([tool, count]) => {
      const opt = document.createElement("option");
      opt.value = tool;
      opt.textContent = `${tool} (${count})`;
      techSelect.appendChild(opt);
    });
  }

  function renderCategoryPills() {
    categoryPills.innerHTML = orderedCategories
      .map((cat) => {
        const count =
          cat === "All"
            ? projects.length
            : projects.filter((p) => (p.categories || []).includes(cat)).length;
        if (count === 0 && cat !== "All") return "";
        const isActive = activeCategory === cat;
        return `<button type="button" class="cat-pill ${isActive ? "active" : ""}" data-cat="${escapeHtml(cat)}" role="tab" aria-selected="${isActive}">${escapeHtml(cat)} (${count})</button>`;
      })
      .join("");

    categoryPills.querySelectorAll(".cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat");
        renderCategoryPills();
        renderProjects();
      });
    });
  }

  function getFilteredAndSorted() {
    const q = searchQuery.trim().toLowerCase();

    const filtered = projects.filter((p) => {
      const catOk = activeCategory === "All" || (p.categories || []).includes(activeCategory);
      const techOk = activeTech === "all" || getNormalizedTools(p).includes(activeTech);
      if (!catOk || !techOk) return false;
      if (!q) return true;

      const haystack = [
        p.title,
        p.repoName,
        p.summary,
        p.overview,
        p.primaryCategory,
        p.dataBadge,
        ...(p.categories || []),
        ...(p.tools || [])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });

    filtered.sort((a, b) => {
      if (sortMode === "recent") {
        return (b.updatedAt || "").localeCompare(a.updatedAt || "");
      }
      if (sortMode === "alpha") {
        return a.title.localeCompare(b.title);
      }
      return (a.featuredOrder || 999) - (b.featuredOrder || 999);
    });

    return filtered;
  }

  function renderProjects() {
    const list = getFilteredAndSorted();
    const hasFilters = activeCategory !== "All" || activeTech !== "all" || searchQuery.trim() !== "";

    resultsCount.textContent = `Showing ${list.length} of ${projects.length} public repositories`;
    resetBtn.style.display = hasFilters ? "inline-flex" : "none";

    if (list.length === 0) {
      projectsGrid.innerHTML = "";
      emptyState.style.display = "block";
      return;
    }

    emptyState.style.display = "none";
    projectsGrid.innerHTML = list
      .map((p) => {
        const href = detailUrl(p.slug);
        const visibleTags = (p.tools || []).slice(0, 4);
        const extraCount = (p.tools || []).length - visibleTags.length;
        const fitClass = p.thumbnailFit === "contain" ? "contain-fit" : "";

        const rightBadge = p.liveUrl
          ? `<span class="card-live-badge"><span class="pill-dot"></span>LIVE</span>`
          : p.dataBadge && /simulated|synthetic|research/i.test(p.dataBadge)
          ? `<span class="card-env-badge">${escapeHtml(p.dataBadge.replace(" Dataset", "").replace(" Data", ""))}</span>`
          : "";

        return `
          <a class="project-card" href="${escapeHtml(href)}" aria-label="View details for ${escapeHtml(p.title)}">
            <div class="card-thumb-wrap">
              <img class="card-thumb ${fitClass}" src="${escapeHtml(p.thumbnail)}" alt="${escapeHtml(p.thumbnailAlt || p.title)}" loading="lazy" />
              <div class="card-badges">
                <span class="card-cat-badge">${escapeHtml(p.primaryCategory)}</span>
                ${rightBadge}
              </div>
            </div>
            <div class="card-body">
              <h3 class="card-title">${escapeHtml(p.title)}</h3>
              <p class="card-summary">${escapeHtml(p.summary)}</p>
              <div class="card-tags">
                ${visibleTags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
                ${extraCount > 0 ? `<span class="tech-tag">+${extraCount}</span>` : ""}
              </div>
              <div class="card-footer">
                <span class="card-cta">
                  View Project Details
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </span>
                <span class="card-repo-meta">${escapeHtml(p.updatedAt)}</span>
              </div>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function resetAllFilters() {
    activeCategory = "All";
    activeTech = "all";
    searchQuery = "";
    sortMode = "featured";
    searchInput.value = "";
    techSelect.value = "all";
    sortSelect.value = "featured";
    renderCategoryPills();
    renderProjects();
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProjects();
    });
  }
  if (techSelect) {
    techSelect.addEventListener("change", (e) => {
      activeTech = e.target.value;
      renderProjects();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortMode = e.target.value;
      renderProjects();
    });
  }
  if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

  populateTechFilter();
  renderCategoryPills();
  renderProjects();
})();
