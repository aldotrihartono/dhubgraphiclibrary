/* Shared behaviour: menu, footer, home page (showreel + grid), project page. */
(() => {
  const S = window.SITE, P = window.PROJECTS, asset = window.projectAsset;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const link = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page;
  const home = page === "home" ? "" : "index.html";

  /* ---------- Top bar + menu ---------- */
  document.body.insertAdjacentHTML("afterbegin", `
    <header class="topbar">
      <a class="brand" href="${home || "#top"}">${esc(S.name)}</a>
      <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menuPanel" aria-label="Open menu">
        <span class="ic" aria-hidden="true">
          <svg class="i-open" width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 5.5h11M2.5 10.5h11"/></svg>
          <svg class="i-close" width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>
        </span>
      </button>
    </header>
    <nav class="menu-panel" id="menuPanel" aria-label="Main menu" aria-hidden="true">
      <div class="menu-main">
        <ul>
          <li><a class="big" href="${home}#top">Home</a></li>
          <li><a class="big" href="${home}#work">Work</a></li>
          <li><a class="big" href="${home}#contact">Contact</a></li>
        </ul>
        <div class="menu-foot">
          <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>
          ${S.social.map((s) => `<a href="${esc(s.href)}">${esc(s.label)}</a>`).join("")}
        </div>
      </div>
      <div class="menu-work">
        <h2>All projects (${P.length})</h2>
        <ol>${P.map((p) => `
          <li><a href="${link(p)}">
            <img src="${asset(p, p.cover)}" alt="" loading="lazy">
            <span class="t">${esc(p.title)}</span>
            <span class="s">${esc(p.scope.join(", "))}</span>
          </a></li>`).join("")}
        </ol>
      </div>
    </nav>`);

  const btn = $("#menuBtn"), panel = $("#menuPanel");
  const setMenu = (open) => {
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    panel.setAttribute("aria-hidden", !open);
    panel.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) setTimeout(() => panel.querySelector("a")?.focus({ preventScroll: true }), 300);
  };
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
  panel.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("is-open")) { setMenu(false); btn.focus(); } });

  /* ---------- Contact + footer (both pages) ---------- */
  const footer = $("#site-footer");
  if (footer) footer.outerHTML = `
    <section class="contact" id="contact" aria-labelledby="contact-h">
      <h2 class="display" id="contact-h">Have a design request? Let’s make it.</h2>
      <div class="contact-row">
        <div><a class="mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a></div>
        <div>
          <h3>What we do</h3>
          <p>Brand identity, packaging, campaigns, wayfinding, motion and print.</p>
        </div>
        <div>
          <h3>Follow</h3>
          <ul>${S.social.map((s) => `<li><a href="${esc(s.href)}">${esc(s.label)}</a></li>`).join("")}</ul>
        </div>
      </div>
    </section>
    <footer class="footer">
      <span>© ${new Date().getFullYear()} ${esc(S.name)}</span>
      <a href="#top">Back to top</a>
    </footer>`;

  /* ---------- Brand colour follows the section under it ---------- */
  const tone = () => {
    const y = 50;
    const dark = [...document.querySelectorAll(".hero, .contact, .footer")]
      .some((el) => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
    document.body.classList.toggle("on-dark", dark);
  };
  let ticking = false;
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { tone(); ticking = false; }); } }, { passive: true });
  addEventListener("resize", tone);

  /* ---------- Home ---------- */
  if (page === "home") {
    $("#site-title").textContent = S.name;
    $("#statement").textContent = S.statement;
    document.title = `${S.name} — Selected work`;

    // Showreel: one looping film
    const reel = $("#reel"), toggle = $("#reel-toggle");
    reel.innerHTML = `<video src="${esc(S.reelVideo)}" ${S.reelPoster ? `poster="${esc(S.reelPoster)}"` : ""} muted loop playsinline preload="auto" aria-hidden="true"></video>`;
    const video = reel.querySelector("video");
    const setPaused = (paused) => {
      toggle.setAttribute("aria-pressed", paused);
      toggle.querySelector(".lbl").textContent = paused ? "Play showreel" : "Pause showreel";
    };
    if (reduced) setPaused(true);
    else video.play().then(() => setPaused(false)).catch(() => setPaused(true));
    toggle.addEventListener("click", () => {
      if (video.paused) { video.play(); setPaused(false); } else { video.pause(); setPaused(true); }
    });

    // Grid: one 6-column system, rows follow a rhythm of different card widths.
    $("#work-count").textContent = `${P.length} projects`;
    const grid = $("#grid");
    grid.innerHTML = P.map((p) => `
      <li class="card">
        <a href="${link(p)}">
          <img src="${asset(p, p.cover)}" alt="${esc(p.title)} — ${esc(p.scope.join(", "))}" loading="lazy">
          <span class="info">
            <span class="title">${esc(p.title)}</span>
            <span class="scope">${esc(p.scope.join(", "))}</span>
          </span>
        </a>
      </li>`).join("");

    // Row rhythms (spans per card). Edit these to change the pattern.
    const RHYTHM = {
      6: [[2, 4], [2, 2, 2], [4, 2], [3, 3]],   // desktop: small+wide, three equal, wide+small, two halves
      2: [[1, 1], [2]]                          // tablet: pair, then one full-width
    };
    const layout = () => {
      const cols = parseInt(getComputedStyle(grid).getPropertyValue("--cols"), 10) || 6;
      const cards = [...grid.children];
      const spans = [];
      if (RHYTHM[cols]) {
        let r = 0;
        while (spans.length < cards.length) {
          const left = cards.length - spans.length;
          let row = RHYTHM[cols][r++ % RHYTHM[cols].length];
          if (left < row.length) row = Array(left).fill(cols / left);   // even split for the last row
          spans.push(...row);
        }
      }
      cards.forEach((card, i) => {
        const span = spans[i] || 1;
        card.style.setProperty("--span", span);
        const p = P[i], wide = cols > 1 && span / cols >= .6;
        card.querySelector("img").src = asset(p, wide && p.coverWide ? p.coverWide : p.cover);
      });
    };
    layout();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(layout, 120); });
  }

  /* ---------- Project ---------- */
  if (page === "project") {
    const slug = new URLSearchParams(location.search).get("p");
    const i = P.findIndex((p) => p.slug === slug);
    const main = $("#project");
    if (i < 0) {
      main.innerHTML = `<div class="p-missing"><h1 class="display">We couldn’t find that project.</h1><p><a href="index.html#work">See all projects</a></p></div>`;
      return;
    }
    const p = P[i], next = P[(i + 1) % P.length];
    const img = (f, alt = "") => `<img src="${asset(p, f)}" alt="${esc(alt)}" loading="lazy">`;
    const block = (b) => {
      if (b.t === "text") return `<div class="p-row text">${b.cols.map((c) => `<p>${esc(c)}</p>`).join("")}</div>`;
      if (b.t === "video") return `<div class="p-row full"><video src="${asset(p, b.src)}" ${b.poster ? `poster="${asset(p, b.poster)}"` : ""} autoplay muted loop playsinline></video></div>`;
      const srcs = [].concat(b.src);
      return `<div class="p-row ${b.t}">${srcs.map((s) => img(s, p.title)).join("")}</div>`;
    };
    document.title = `${p.title} — ${S.name}`;
    main.innerHTML = `
      <header class="p-head">
        <div class="p-title">
          <h1 class="display">${esc(p.title)}</h1>
          <p class="client">for ${esc(p.client)}</p>
        </div>
        <p class="p-summary">${esc(p.summary)}</p>
        <div class="p-meta">
          <div><h2>Scope</h2><p>${p.scope.map(esc).join("<br>")}</p></div>
          <div><h2>Year</h2><p>${esc(p.year)}</p></div>
          <div><h2>Team</h2><p>${p.credits.map(esc).join("<br>")}</p></div>
        </div>
      </header>
      <div class="p-body">${p.blocks.map(block).join("")}</div>
      <a class="p-next" href="${link(next)}">
        <span class="lbl">Next project</span>
        <span class="row">
          <span class="name display">${esc(next.title)}</span>
          <img src="${asset(next, next.cover)}" alt="" loading="lazy">
        </span>
      </a>`;
    // first image is above the fold — load it straight away
    main.querySelector(".p-body img")?.removeAttribute("loading");
  }

  tone();
})();
