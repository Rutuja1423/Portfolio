(function () {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const root = document.getElementById("projectDetailRoot");
  const slug = document.body.getAttribute("data-project-slug");

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInline(str) {
    return escapeHtml(str).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function assetPath(relPath) {
    return `../../${relPath}`;
  }

  function homeProjectsUrl() {
    return window.location.protocol === "file:" ? "../../index.html#projects" : "../../#projects";
  }

  function siblingProjectUrl(targetSlug) {
    return window.location.protocol === "file:"
      ? `../${targetSlug}/index.html`
      : `../${targetSlug}/`;
  }

  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1 || !root) {
    if (root) {
      root.innerHTML = `
        <div class="container" style="padding:80px 24px;text-align:center;">
          <h1>Project Not Found</h1>
          <p style="color:var(--text-muted);">The requested project could not be located.</p>
          <a class="btn btn-primary" href="${homeProjectsUrl()}">Back to All Projects</a>
        </div>`;
    }
    return;
  }

  const p = projects[idx];
  const prevProject = idx > 0 ? projects[idx - 1] : projects[projects.length - 1];
  const nextProject = idx < projects.length - 1 ? projects[idx + 1] : projects[0];

  // Related projects by shared category or overlapping technology
  const related = projects
    .filter((other) => other.slug !== p.slug)
    .map((other) => {
      const sharedCats = (other.categories || []).filter((c) => (p.categories || []).includes(c)).length;
      const sharedTools = (other.tools || []).filter((t) => (p.tools || []).includes(t)).length;
      return { project: other, score: sharedCats * 3 + sharedTools };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.project);

  function renderBullets(items) {
    if (!items || items.length === 0) {
      return `<p>Not specified in the repository documentation.</p>`;
    }
    return `<ul class="detail-list">${items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ul>`;
  }

  function renderMetricsTable(rows) {
    if (!rows || rows.length === 0) return "";
    return `
      <div class="metrics-table-wrap">
        <table class="metrics-table">
          <thead>
            <tr>
              <th>Component / Metric</th>
              <th>Primary Value</th>
              <th>Secondary Detail</th>
              <th>Notes / Context</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r) => `
              <tr>
                <td><strong>${escapeHtml(r.label)}</strong></td>
                <td>${escapeHtml(r.col1)}</td>
                <td>${escapeHtml(r.col2)}</td>
                <td>${escapeHtml(r.col3)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
  }

  const liveBannerHtml = p.liveUrl
    ? p.embedSupported
      ? `
        <div class="live-embed-box">
          <div class="live-embed-bar">
            <span><strong>Live Hosted Preview</strong> — ${escapeHtml(p.liveUrl)}</span>
            <a class="btn btn-primary btn-sm" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener">Open in New Tab</a>
          </div>
          <iframe class="live-iframe" src="${escapeHtml(p.liveUrl)}" title="${escapeHtml(p.title)} Live Preview" loading="lazy"></iframe>
        </div>`
      : `
        <div class="notice-banner">
          <strong>Live Deployment Available:</strong> ${formatInline(p.liveNote || "Open the deployed application in a new tab using the button above.")}
        </div>`
    : p.liveNote
    ? `<div class="notice-banner"><strong>Deployment Status:</strong> ${formatInline(p.liveNote)}</div>`
    : "";

  const isPrototypeOrSim = /simulated|synthetic|research/i.test(p.dataBadge || "");

  root.innerHTML = `
    <div class="container">
      <div class="detail-topbar">
        <a class="btn btn-secondary btn-sm" href="${homeProjectsUrl()}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          Back to All Projects
        </a>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn btn-ghost btn-sm" href="${siblingProjectUrl(prevProject.slug)}">← Previous Project</a>
          <a class="btn btn-ghost btn-sm" href="${siblingProjectUrl(nextProject.slug)}">Next Project →</a>
        </div>
      </div>

      <!-- 1. Project Overview Hero -->
      <section class="detail-hero">
        <div class="detail-hero-card">
          <div>
            <div class="detail-meta-row">
              <span class="pill-badge">${escapeHtml(p.primaryCategory)}</span>
              ${
                p.liveUrl
                  ? `<span class="card-live-badge"><span class="pill-dot"></span>Verified Live Deployment</span>`
                  : ""
              }
              ${
                p.dataBadge
                  ? `<span class="${isPrototypeOrSim ? "card-env-badge" : "edu-badge"}">${escapeHtml(p.dataBadge)}</span>`
                  : ""
              }
            </div>
            <h1 class="detail-title">${escapeHtml(p.title)}</h1>
            <p class="detail-short-desc">${formatInline(p.overview)}</p>

            <div class="detail-action-row">
              ${
                p.liveUrl
                  ? `<a class="btn btn-primary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener">${escapeHtml(p.liveLabel || "View Live Project")} ↗</a>`
                  : ""
              }
              <a class="btn ${p.liveUrl ? "btn-secondary" : "btn-primary"}" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener">
                Open GitHub Repository ↗
              </a>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);">
              Repository: ${escapeHtml(p.repoName)} · Last pushed: ${escapeHtml(p.updatedAt)}
            </div>
          </div>

          <div class="detail-hero-thumb" data-lightbox-src="${escapeHtml(assetPath(p.thumbnail))}" data-lightbox-caption="${escapeHtml(p.thumbnailAlt || p.title)}">
            <img src="${escapeHtml(assetPath(p.thumbnail))}" alt="${escapeHtml(p.thumbnailAlt || p.title)}" />
          </div>
        </div>
        ${liveBannerHtml}
      </section>

      <!-- Main 13-Section Layout + Sticky Sidebar -->
      <div class="detail-layout">
        <div class="detail-main">
          <!-- 2. Problem Statement -->
          <section class="detail-section">
            <h2><span class="sec-num">02</span> Problem Statement</h2>
            ${(p.problemStatement || []).map((para) => `<p>${formatInline(para)}</p>`).join("")}
          </section>

          <!-- 3. Project Objectives -->
          <section class="detail-section">
            <h2><span class="sec-num">03</span> Project Objectives</h2>
            ${renderBullets(p.objectives?.goals)}
            <div class="kv-grid" style="margin-top:14px;">
              <div class="kv-item">
                <div class="kv-label">Expected Analytical Output</div>
                <div class="kv-value">${escapeHtml(p.objectives?.expectedOutput || "Not specified in the repository documentation.")}</div>
              </div>
              <div class="kv-item">
                <div class="kv-label">Intended Users / Context</div>
                <div class="kv-value">${escapeHtml(p.objectives?.intendedUsers || "Not specified in the repository documentation.")}</div>
              </div>
            </div>
          </section>

          <!-- 4. Dataset Information -->
          <section class="detail-section">
            <h2><span class="sec-num">04</span> Dataset Information</h2>
            <div class="kv-grid">
              <div class="kv-item">
                <div class="kv-label">Dataset Source</div>
                <div class="kv-value">${escapeHtml(p.dataset?.source || "Not specified in the repository documentation.")}</div>
              </div>
              <div class="kv-item">
                <div class="kv-label">Records &amp; Features</div>
                <div class="kv-value">${escapeHtml(p.dataset?.recordsAndFeatures || "Not specified in the repository documentation.")}</div>
              </div>
              <div class="kv-item">
                <div class="kv-label">Collection Period</div>
                <div class="kv-value">${escapeHtml(p.dataset?.collectionPeriod || "Not specified in the repository documentation.")}</div>
              </div>
              <div class="kv-item">
                <div class="kv-label">Data Authenticity</div>
                <div class="kv-value">${escapeHtml(p.dataset?.authenticity || "Not specified in the repository documentation.")}</div>
              </div>
            </div>
            <p style="margin-top:14px;"><strong>Structure &amp; Variables:</strong> ${formatInline(p.dataset?.structure || "Not specified in the repository documentation.")}</p>
          </section>

          <!-- 5. Data Cleaning and Preparation -->
          <section class="detail-section">
            <h2><span class="sec-num">05</span> Data Cleaning &amp; Preparation</h2>
            ${renderBullets(p.dataCleaning)}
          </section>

          <!-- 6. Exploratory Data Analysis -->
          <section class="detail-section">
            <h2><span class="sec-num">06</span> Exploratory Data Analysis</h2>
            ${renderBullets(p.eda)}
          </section>

          <!-- 7. Methodology and Technical Implementation -->
          <section class="detail-section">
            <h2><span class="sec-num">07</span> Methodology &amp; Technical Implementation</h2>
            ${renderBullets(p.methodology)}
          </section>

          <!-- 8. Tools and Technologies -->
          <section class="detail-section">
            <h2><span class="sec-num">08</span> Tools &amp; Technologies</h2>
            <div class="chip-wrap">
              ${(p.tools || []).map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
            </div>
          </section>

          <!-- 9. Results and Key Findings -->
          <section class="detail-section">
            <h2><span class="sec-num">09</span> Results &amp; Key Findings</h2>
            <p>${formatInline(p.results?.summary || "Not specified in the repository documentation.")}</p>
            ${renderMetricsTable(p.results?.metricsTable)}
            ${
              p.results?.interpretation
                ? `<p style="margin-top:14px;"><strong>Interpretation:</strong> ${formatInline(p.results.interpretation)}</p>`
                : ""
            }
          </section>

          <!-- 10. Business or Practical Insights -->
          <section class="detail-section">
            <h2><span class="sec-num">10</span> Business &amp; Practical Insights</h2>
            ${renderBullets(p.businessInsights)}
          </section>

          <!-- 11. Project Screenshots and Visualizations -->
          <section class="detail-section">
            <h2><span class="sec-num">11</span> Project Screenshots &amp; Visualizations (${(p.visuals || []).length})</h2>
            <p style="margin-bottom:14px;color:var(--text-muted);font-size:0.86rem;">Click any visualization to enlarge it in full resolution.</p>
            <div class="visual-gallery-grid">
              ${(p.visuals || [])
                .map(
                  (v) => `
                <figure class="visual-card" style="margin:0;" data-lightbox-src="${escapeHtml(assetPath(v.src))}" data-lightbox-caption="${escapeHtml(v.caption)}">
                  <img src="${escapeHtml(assetPath(v.src))}" alt="${escapeHtml(v.caption)}" loading="lazy" />
                  <figcaption class="visual-caption">${escapeHtml(v.caption)}</figcaption>
                </figure>`
                )
                .join("")}
            </div>
          </section>

          <!-- 12. Challenges and Limitations -->
          <section class="detail-section">
            <h2><span class="sec-num">12</span> Challenges &amp; Limitations</h2>
            ${renderBullets(p.challenges)}
          </section>

          <!-- 13. Project Links -->
          <section class="detail-section">
            <h2><span class="sec-num">13</span> Project Links</h2>
            <div class="detail-action-row" style="margin-bottom:0;">
              ${(p.links || [])
                .map(
                  (lnk) =>
                    `<a class="btn ${lnk.type === "live" ? "btn-primary" : "btn-secondary"}" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener">${escapeHtml(lnk.label)} ↗</a>`
                )
                .join("")}
            </div>
          </section>

          <!-- Previous / Next Navigation -->
          <div class="prev-next-nav">
            <a class="pn-card" href="${siblingProjectUrl(prevProject.slug)}">
              <div class="pn-label">← Previous Project</div>
              <div class="pn-title">${escapeHtml(prevProject.title)}</div>
            </a>
            <a class="pn-card next" href="${siblingProjectUrl(nextProject.slug)}">
              <div class="pn-label">Next Project →</div>
              <div class="pn-title">${escapeHtml(nextProject.title)}</div>
            </a>
          </div>
        </div>

        <!-- Sticky Quick-Facts Sidebar -->
        <aside class="detail-sidebar">
          <div class="sidebar-card">
            <h3>Project Snapshot</h3>
            <div class="sidebar-kv">
              <div class="sidebar-kv-row"><span>Repository</span><strong>${escapeHtml(p.repoName)}</strong></div>
              <div class="sidebar-kv-row"><span>Primary Category</span><strong>${escapeHtml(p.primaryCategory)}</strong></div>
              <div class="sidebar-kv-row"><span>Categories</span><strong>${escapeHtml((p.categories || []).join(", "))}</strong></div>
              <div class="sidebar-kv-row"><span>Dataset Type</span><strong>${escapeHtml(p.dataBadge || "Public")}</strong></div>
              <div class="sidebar-kv-row"><span>Last Pushed</span><strong>${escapeHtml(p.updatedAt)}</strong></div>
              <div class="sidebar-kv-row"><span>Visuals</span><strong>${(p.visuals || []).length}</strong></div>
            </div>
            <div style="display:grid;gap:8px;margin-top:16px;">
              ${
                p.liveUrl
                  ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener">${escapeHtml(p.liveLabel || "View Live Project")} ↗</a>`
                  : ""
              }
              <a class="btn btn-secondary btn-sm" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener">Open GitHub Repository ↗</a>
              <a class="btn btn-ghost btn-sm" href="${homeProjectsUrl()}">← Back to All Projects</a>
            </div>
          </div>
        </aside>
      </div>

      <!-- Related Projects -->
      <section class="related-section">
        <div class="section-header" style="margin-bottom:20px;">
          <div>
            <div class="section-eyebrow">Explore More</div>
            <h2 class="section-title" style="font-size:1.45rem;">Related Projects</h2>
          </div>
        </div>
        <div class="projects-grid">
          ${related
            .map(
              (rel) => `
            <a class="project-card" href="${siblingProjectUrl(rel.slug)}">
              <div class="card-thumb-wrap">
                <img class="card-thumb ${rel.thumbnailFit === "contain" ? "contain-fit" : ""}" src="${escapeHtml(assetPath(rel.thumbnail))}" alt="${escapeHtml(rel.thumbnailAlt || rel.title)}" loading="lazy" />
                <div class="card-badges">
                  <span class="card-cat-badge">${escapeHtml(rel.primaryCategory)}</span>
                </div>
              </div>
              <div class="card-body">
                <h3 class="card-title">${escapeHtml(rel.title)}</h3>
                <p class="card-summary">${escapeHtml(rel.summary)}</p>
                <div class="card-footer">
                  <span class="card-cta">View Project Details →</span>
                </div>
              </div>
            </a>`
            )
            .join("")}
        </div>
      </section>
    </div>
  `;

  // Lightbox Modal Wiring
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  root.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.getAttribute("data-lightbox-src"), el.getAttribute("data-lightbox-caption"));
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
