// Builds the page from the content in data.js and wires up the interactions.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICONS = {
    github: '<svg viewBox="0 0 24 24"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z"/></svg>',
  };

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  else if (matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
  $("#theme-toggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  const menuBtn = $("#menu-toggle");
  const navMenu = $(".nav nav");
  menuBtn.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  navMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { navMenu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }
  });
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 20);
    nav.classList.toggle("hide", y > lastY && y > 400 && !navMenu.classList.contains("open"));
    lastY = y;
  }, { passive: true });

  const navLinks = [...document.querySelectorAll("#nav-links a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- Hero ---------- */
  $("#hero-tagline").textContent = PROFILE.tagline;
  const socials = () => `
    <a class="social" href="${PROFILE.github}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>
    <a class="social" href="${PROFILE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>
    <a class="social" href="mailto:${PROFILE.email}" aria-label="Email">${ICONS.mail}</a>`;
  $("#hero-socials").innerHTML = socials();
  $("#contact-socials").innerHTML = socials();

  // Typing effect
  const typed = $("#typed");
  if (reducedMotion) typed.textContent = PROFILE.roles.join(", ");
  else {
    let r = 0, i = 0, deleting = false;
    const tick = () => {
      const word = PROFILE.roles[r];
      typed.textContent = word.slice(0, i);
      if (!deleting && i === word.length) { deleting = true; return setTimeout(tick, 1600); }
      if (deleting && i === 0) { deleting = false; r = (r + 1) % PROFILE.roles.length; }
      i += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 40 : 85);
    };
    tick();
  }

  // Neural-network style background
  const canvas = $("#network");
  const ctx = canvas.getContext("2d");
  let pts = [], W, H, mouse = { x: -999, y: -999 };
  const resize = () => {
    const dpr = Math.min(devicePixelRatio, 2);
    W = canvas.offsetWidth; H = canvas.offsetHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(90, Math.floor((W * H) / 16000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    }));
  };
  const draw = () => {
    const css = getComputedStyle(root);
    const a1 = css.getPropertyValue("--accent").trim();
    const a2 = css.getPropertyValue("--accent-2").trim();
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120) { p.x += dx / d; p.y += dy / d; }
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 130) {
          ctx.globalAlpha = (1 - d / 130) * 0.35;
          ctx.strokeStyle = (i + j) % 3 ? a1 : a2;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 0.8;
    pts.forEach((p, i) => { ctx.fillStyle = i % 4 ? a1 : a2; ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill(); });
    ctx.globalAlpha = 1;
    if (!reducedMotion) requestAnimationFrame(draw);
  };
  resize(); draw();
  addEventListener("resize", resize);
  $(".hero").addEventListener("mousemove", (e) => { const r = canvas.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  $(".hero").addEventListener("mouseleave", () => (mouse = { x: -999, y: -999 }));

  /* ---------- Galaxy starfield (whole page) ---------- */
  const sky = $("#stars");
  const sctx = sky.getContext("2d");
  let stars = [];
  const LIGHT_TINTS = ["124,58,237", "219,39,119", "14,116,144"];
  const STAR_TINTS = ["255,255,255", "255,255,255", "200,220,255", "230,200,255", "180,240,255"];
  const sizeSky = () => {
    const dpr = Math.min(devicePixelRatio, 2);
    sky.width = innerWidth * dpr; sky.height = innerHeight * dpr;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.floor((innerWidth * innerHeight) / 2200);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() < 0.88 ? Math.random() * 1 + 0.25 : Math.random() * 1.6 + 1,
      base: Math.random() * 0.6 + 0.4, speed: Math.random() * 0.002 + 0.0005,
      phase: Math.random() * Math.PI * 2, tint: STAR_TINTS[(Math.random() * STAR_TINTS.length) | 0],
      depth: Math.random() * 0.15 + 0.02,
    }));
  };
  // Spiral galaxies: drawn once into small canvases, then slowly rotated each frame
  const makeGalaxy = (size, arms, hueA, hueB) => {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d"), R = size / 2;
    const core = g.createRadialGradient(R, R, 0, R, R, R * 0.35);
    core.addColorStop(0, "rgba(255,240,255,0.9)");
    core.addColorStop(0.3, `hsla(${hueA},90%,75%,0.45)`);
    core.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = core; g.fillRect(0, 0, size, size);
    for (let i = 0; i < 2600; i++) {
      const arm = i % arms;
      const d = Math.pow(Math.random(), 0.7);              // distance from centre (0..1)
      const ang = arm * ((Math.PI * 2) / arms) + d * 4.2 + (Math.random() - 0.5) * (0.9 - d * 0.5);
      const rr = d * R * 0.95;
      const x = R + Math.cos(ang) * rr, y = R + Math.sin(ang) * rr * 0.92;
      const hue = d < 0.3 ? hueA : hueB;
      g.fillStyle = `hsla(${hue},85%,${70 + Math.random() * 25}%,${(1 - d) * 0.55 + 0.05})`;
      g.fillRect(x, y, Math.random() * 1.6 + 0.4, Math.random() * 1.6 + 0.4);
    }
    return c;
  };
  const galaxies = [
    { img: makeGalaxy(420, 3, 290, 200), x: 0.84, y: 0.8, scale: 1.7, tilt: 0.5, spin: 0.00004, angle: 0.5, alpha: 0.8 },
    { img: makeGalaxy(260, 2, 320, 260), x: 0.1, y: 0.3, scale: 1.3, tilt: 0.6, spin: -0.00006, angle: 2, alpha: 0.6 },
  ];
  const drawGalaxies = (t, off, light) => {
    for (const gx of galaxies) {
      const size = gx.img.width * gx.scale * Math.min(1, innerWidth / 1100);
      const y = gx.y * innerHeight - off * 0.04;
      sctx.save();
      sctx.globalAlpha = light ? gx.alpha * 0.55 : gx.alpha;
      sctx.globalCompositeOperation = light ? "source-over" : "lighter";
      sctx.translate(gx.x * innerWidth, y);
      sctx.scale(1, gx.tilt);                               // view it at an angle
      sctx.rotate(gx.angle + (reducedMotion ? 0 : t * gx.spin));
      sctx.drawImage(gx.img, -size / 2, -size / 2, size, size);
      sctx.restore();
    }
  };
  const drawSky = (t = 0) => {
    sctx.clearRect(0, 0, innerWidth, innerHeight);
    const off = scrollY;
    const light = root.dataset.theme === "light";
    drawGalaxies(t, off, light);
    for (const s of stars) {
      const a = reducedMotion ? s.base : s.base * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
      // gentle parallax: far stars drift slower than near ones as you scroll
      const y = (((s.y - off * s.depth) % innerHeight) + innerHeight) % innerHeight;
      const tint = light ? LIGHT_TINTS[s.tint.length % 3] : s.tint;
      sctx.fillStyle = `rgba(${tint},${a})`;
      sctx.beginPath(); sctx.arc(s.x, y, s.r, 0, Math.PI * 2); sctx.fill();
      if (s.r > 1.2) { // a soft glow on the brightest stars
        sctx.fillStyle = `rgba(${tint},${a * 0.15})`;
        sctx.beginPath(); sctx.arc(s.x, y, s.r * 3, 0, Math.PI * 2); sctx.fill();
      }
    }
    if (!reducedMotion) requestAnimationFrame(drawSky);
  };
  sizeSky(); drawSky();
  addEventListener("resize", () => { sizeSky(); if (reducedMotion) drawSky(); });
  if (reducedMotion) addEventListener("scroll", () => drawSky(), { passive: true });

  // An occasional shooting star
  if (!reducedMotion) {
    const shoot = () => {
      const el = document.createElement("span");
      el.className = "shooting-star";
      el.style.left = 30 + Math.random() * 70 + "vw";
      el.style.top = Math.random() * 45 + "vh";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1500);
      setTimeout(shoot, 1800 + Math.random() * 3500);
    };
    setTimeout(shoot, 1200);
  }

  /* ---------- Stats (count up) ---------- */
  $("#stats").innerHTML = PROFILE.stats.map((s) =>
    `<div class="stat"><b data-to="${s.value}" data-dec="${s.decimals || 0}" data-suf="${s.suffix || ""}">0</b><span>${esc(s.label)}</span></div>`).join("");
  const countUp = (el) => {
    const to = +el.dataset.to, dec = +el.dataset.dec, suf = el.dataset.suf;
    if (reducedMotion) { el.textContent = to.toFixed(dec) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
      else el.textContent = to.toFixed(dec) + suf;
    };
    requestAnimationFrame(step);
  };

  /* ---------- About ---------- */
  $("#about-text").innerHTML = PROFILE.about.map((p) => `<p>${esc(p)}</p>`).join("");

  /* ---------- Projects ---------- */
  const grid = $("#project-grid");
  const norm = (s) => s.toLowerCase();
  grid.innerHTML = PROJECTS.map((p, i) => `
    <button class="card${p.featured ? " featured" : ""}" data-i="${i}" data-cats="${p.categories.join(" ")}" aria-haspopup="dialog">
      <div class="card-top"><span class="card-icon" aria-hidden="true">${p.icon}</span>${p.featured ? '<span class="badge">Featured</span>' : ""}</div>
      <h3>${esc(p.title)}</h3>
      <span class="sub mono">${esc(p.subtitle)}${p.date ? " · " + esc(p.date) : ""}</span>
      <p>${esc(p.summary)}</p>
      <div class="tags">${p.tech.map((t) => `<span class="tag" data-t="${esc(norm(t))}">${esc(t)}</span>`).join("")}</div>
      <span class="more">View details →</span>
    </button>`).join("");
  const cards = [...grid.children];

  // Spotlight that follows the mouse
  cards.forEach((c) => c.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  }));

  let activeCat = "all", activeSkill = null;
  const applyFilter = () => {
    cards.forEach((c) => {
      const p = PROJECTS[c.dataset.i];
      const catOk = activeCat === "all" || p.categories.includes(activeCat);
      const skillOk = !activeSkill || p.tech.some((t) => norm(t) === activeSkill);
      const show = catOk && skillOk;
      c.classList.toggle("hidden", !show);
      if (show) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
      c.querySelectorAll(".tag").forEach((t) => t.classList.toggle("hit", t.dataset.t === activeSkill));
    });
    document.querySelectorAll("#filters .chip").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === activeCat));
    const note = $("#active-skill");
    note.hidden = !activeSkill;
    if (activeSkill) {
      const label = SKILLS.flatMap((g) => g.items).find((s) => norm(s) === activeSkill) || activeSkill;
      note.innerHTML = `Showing projects that use <b>${esc(label)}</b> <button type="button" id="clear-skill">clear</button>`;
      $("#clear-skill").onclick = () => { activeSkill = null; applyFilter(); };
    }
  };

  $("#filters").innerHTML = CATEGORIES.map((c) => {
    const n = c.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(c.id)).length;
    return `<button class="chip" data-cat="${c.id}" aria-pressed="${c.id === "all"}">${esc(c.label)}<span class="count">${n}</span></button>`;
  }).join("");
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    activeCat = b.dataset.cat; activeSkill = null; applyFilter();
  });

  // Details popup
  const modal = $("#modal");
  const openProject = (p) => {
    $("#modal-body").innerHTML = `
      <span class="card-icon" aria-hidden="true">${p.icon}</span>
      <h3 id="modal-title">${esc(p.title)}</h3>
      <p class="sub mono">${esc(p.subtitle)}${p.date ? " · " + esc(p.date) : ""}</p>
      <p class="lead">${esc(p.summary)}</p>
      <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      ${p.links.length ? `<div class="modal-links">${p.links.map((l) => `<a class="btn ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}`;
    modal.showModal();
  };
  grid.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openProject(PROJECTS[c.dataset.i]); });
  $("#modal-close").onclick = () => modal.close();
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  // Live GitHub repos
  $("#gh-profile").href = PROFILE.github;
  const LANG_COLORS = { JavaScript: "#f1e05a", HTML: "#e34c26", CSS: "#563d7c", Kotlin: "#A97BFF", Python: "#3572A5", Java: "#b07219", C: "#555555", TypeScript: "#3178c6" };
  const nice = (n) => n.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ");
  fetch(`https://api.github.com/users/${PROFILE.githubUser}/repos?per_page=100&sort=updated`)
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((repos) => {
      repos = repos.filter((r) => !r.fork);
      $("#gh-grid").innerHTML = repos.map((r) => `
        <a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
          <b>${esc(r.name)}</b>
          <p>${esc(r.description || nice(r.name))}</p>
          <div class="meta">
            ${r.language ? `<span><i class="dot" style="background:${LANG_COLORS[r.language] || "#888"}"></i>${esc(r.language)}</span>` : ""}
            <span>★ ${r.stargazers_count}</span>
            <span>Updated ${new Date(r.pushed_at || r.updated_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</span>
          </div>
        </a>`).join("");
    })
    .catch(() => {
      $("#gh-grid").innerHTML = `<p class="muted">Couldn't load repositories right now. <a class="link" href="${PROFILE.github}" target="_blank" rel="noopener">See them on GitHub ↗</a></p>`;
    });

  /* ---------- Experience tabs ---------- */
  const tabs = $("#exp-tabs"), panel = $("#exp-panel");
  tabs.innerHTML = EXPERIENCE.map((x, i) =>
    `<button class="exp-tab" role="tab" id="tab-${i}" aria-selected="${i === 0}" data-i="${i}" tabindex="${i === 0 ? 0 : -1}">${esc(x.org)}<small>${esc(x.date)}</small></button>`).join("");
  const showJob = (i) => {
    const x = EXPERIENCE[i];
    tabs.querySelectorAll(".exp-tab").forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute("aria-labelledby", "tab-" + i);
    panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";
    panel.innerHTML = `
      <h3>${esc(x.role)} <span>@ ${esc(x.org)}</span></h3>
      <p class="when mono">${esc(x.date)} · ${esc(x.type)}</p>
      <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      ${x.tech.length ? `<div class="tags">${x.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}`;
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".exp-tab"); if (b) showJob(+b.dataset.i); });
  tabs.addEventListener("keydown", (e) => {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const cur = +document.activeElement.dataset.i || 0;
    const next = (cur + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + EXPERIENCE.length) % EXPERIENCE.length;
    showJob(next); tabs.children[next].focus();
  });
  showJob(0);

  /* ---------- Skills ---------- */
  const usedIn = (s) => PROJECTS.filter((p) => p.tech.some((t) => norm(t) === norm(s))).length;
  $("#skills-list").innerHTML = SKILLS.map((g) => `
    <div class="skill-group reveal">
      <h3>${esc(g.group)}</h3>
      <div class="skill-list">${g.items.map((s) => {
        const n = usedIn(s);
        return n
          ? `<button class="skill" data-skill="${esc(norm(s))}" title="See ${n} project${n > 1 ? "s" : ""} using ${esc(s)}">${esc(s)}<span class="n">${n}</span></button>`
          : `<span class="skill">${esc(s)}</span>`;
      }).join("")}</div>
    </div>`).join("");
  $("#skills-list").addEventListener("click", (e) => {
    const b = e.target.closest("button.skill"); if (!b) return;
    activeSkill = b.dataset.skill; activeCat = "all"; applyFilter();
    $("#projects").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });

  /* ---------- Education ---------- */
  const E = EDUCATION;
  $("#edu-card").innerHTML = `
    <h3>${esc(E.school)}</h3>
    <p class="deg">${esc(E.degree)}</p>
    <div class="edu-meta"><span><b>GPA</b> ${esc(E.gpa)}</span><span>${esc(E.date)}</span><span>${esc(E.extra)}</span></div>
    <div class="course-tabs">${E.areas.map((a, i) => {
      const n = E.courses.filter((c) => c.area === a.id).length;
      return `<button class="chip" data-g="${a.id}" aria-pressed="${i === 0}">${esc(a.label)}<span class="count">${n}</span></button>`;
    }).join("")}</div>
    <div class="courses" id="courses"></div>`;
  const showCourses = (g) => {
    $("#edu-card").querySelectorAll(".course-tabs .chip").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === g));
    $("#courses").innerHTML = E.courses.filter((c) => c.area === g)
      .map((c, i) => `<div class="course" style="animation-delay:${i * 30}ms"><span><small class="mono code">${esc(c.code)}</small>${esc(c.name)}</span></div>`).join("");
  };
  $("#edu-card").querySelector(".course-tabs").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) showCourses(b.dataset.g); });
  showCourses(E.areas[0].id);

  $("#awards").innerHTML = ACHIEVEMENTS.map((a) => `<li><span class="ico" aria-hidden="true">${a.icon}</span><div>${esc(a.title)}<small>${esc(a.date)}</small></div></li>`).join("");
  $("#certs").innerHTML = CERTIFICATIONS.map((c) => `
    <li class="cert reveal" style="--c:${c.color}">
      <div class="cert-top"><span class="cert-icon" aria-hidden="true">${c.icon}</span><span class="cert-issuer mono">${esc(c.issuer)}</span></div>
      <h4>${esc(c.topic)}</h4>
      <p class="cert-program">${esc(c.program)}</p>
      <p class="cert-note">${esc(c.note)}</p>
      <span class="cert-date mono">${esc(c.date)}</span>
    </li>`).join("");

  /* ---------- Contact ---------- */
  $("#email-btn").href = "mailto:" + PROFILE.email;
  const toast = (msg) => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2200); };
  $("#copy-email").onclick = () => navigator.clipboard.writeText(PROFILE.email).then(() => toast("Email copied!"), () => toast(PROFILE.email));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      en.target.querySelectorAll("[data-to]").forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
