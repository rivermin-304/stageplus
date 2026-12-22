(() => {
  const cfg = window.SITE_CONFIG || {};
  const works = window.DISCOGRAPHY || [];
  const $ = (s, el = document) => el.querySelector(s);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- NAV ---------- */
  const nav = $("#nav");
  const burger = $("#nav-burger");
  const toTop = $("#to-top");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    toTop.classList.toggle("show", window.scrollY > window.innerHeight * 0.6);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    toTop.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max).toFixed(3) : 0);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  $("#nav-menu").addEventListener("click", (e) => {
    if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }
  });

  /* ---------- INTRO WAVEFORM ---------- */
  const canvas = $("#intro-wave");
  const ctx = canvas.getContext("2d");
  let W, H, dpr;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = (t) => {
    ctx.clearRect(0, 0, W, H);
    const gap = W < 700 ? 5 : 6;
    const count = Math.floor(W / gap);
    const mid = H / 2;
    for (let i = 0; i < count; i++) {
      const x = i * gap + gap / 2;
      const nx = x / W;                                  // 0..1
      const edge = Math.pow(Math.abs(nx - 0.5) * 2, 2.2); // 가운데는 낮고 양옆은 높게
      const wave =
        Math.sin(i * 0.21 + t * 0.0016) * 0.5 +
        Math.sin(i * 0.053 - t * 0.0009) * 0.35 +
        Math.sin(i * 0.9 + t * 0.003) * 0.15;
      const amp = (0.12 + edge * 0.88) * (0.55 + 0.45 * Math.abs(wave));
      const h = Math.max(2, amp * H * 0.42);
      const alpha = 0.15 + edge * 0.75;
      const g = ctx.createLinearGradient(0, mid - h, 0, mid + h);
      g.addColorStop(0, `rgba(47,91,255,0)`);
      g.addColorStop(0.5, `rgba(88,124,255,${alpha})`);
      g.addColorStop(1, `rgba(47,91,255,0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x, mid - h, 1.2, h * 2);
    }
  };
  let running = true;
  const loop = (t) => { if (running) draw(t); requestAnimationFrame(loop); };
  if (reduceMotion) draw(0); else requestAnimationFrame(loop);
  new IntersectionObserver(([e]) => { running = e.isIntersecting; }).observe($("#intro"));

  /* ---------- DISCOGRAPHY ---------- */
  const grid = $("#disco-grid");
  const tabs = $("#year-tabs");
  const years = [...new Set(works.map((w) => w.year))].sort((a, b) => b - a);

  const hue = (str) => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

  works.forEach((w) => {
    const li = document.createElement("li");
    li.dataset.year = w.year;
    const a = document.createElement(w.link ? "a" : "div");
    a.className = "disco-card";
    a.tabIndex = 0;
    if (w.link) { a.href = w.link; a.target = "_blank"; a.rel = "noopener"; }

    const fig = document.createElement("figure");
    if (w.cover) {
      const img = document.createElement("img");
      img.src = w.cover; img.alt = `${w.artist} - ${w.album}`; img.loading = "lazy";
      fig.appendChild(img);
    } else {
      const h = hue(w.album);
      fig.classList.add("placeholder");
      const base = 205 + (h % 75); // 브랜드 톤에 맞춘 블루~퍼플 계열
      fig.style.background = `linear-gradient(135deg, hsl(${base} 55% 32%), hsl(${base + 25} 50% 10%))`;
      fig.innerHTML = `<span class="ph-title"></span>`;
      fig.firstChild.textContent = w.album;
    }

    const info = document.createElement("div");
    info.className = "disco-info";
    const artist = document.createElement("p"); artist.className = "artist"; artist.textContent = w.artist;
    const title = document.createElement("h3"); title.className = "album-title";
    [w.album, w.tracks, w.role].filter(Boolean).forEach((line, i) => {
      if (i) title.appendChild(document.createElement("br"));
      title.appendChild(document.createTextNode(line));
    });
    const date = document.createElement("span"); date.className = "date"; date.textContent = w.year;
    info.append(artist, title, date);

    a.append(fig, info);
    li.appendChild(a);
    grid.appendChild(li);
  });

  // 터치 기기: 첫 탭은 정보 표시, 두 번째 탭에서 링크 이동
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".disco-card");
    if (!card || !window.matchMedia("(hover: none)").matches) return;
    if (!card.classList.contains("touched")) {
      e.preventDefault();
      grid.querySelectorAll(".touched").forEach((c) => c.classList.remove("touched"));
      card.classList.add("touched");
    }
  });

  const filter = (year) => {
    tabs.querySelectorAll("button").forEach((b) => {
      const on = b.dataset.year === String(year);
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on);
    });
    grid.classList.add("fading");
    setTimeout(() => {
      let shown = 0;
      grid.querySelectorAll("li").forEach((li) => {
        const show = year === "all" || li.dataset.year === String(year);
        li.hidden = !show;
        if (show) shown++;
      });
      $("#disco-empty").hidden = shown > 0;
      grid.classList.remove("fading");
    }, reduceMotion ? 0 : 220);
  };

  ["all", ...years].forEach((y) => {
    const b = document.createElement("button");
    b.type = "button";
    b.role = "tab";
    b.dataset.year = y;
    b.textContent = y === "all" ? "ALL" : y;
    b.addEventListener("click", () => filter(y));
    tabs.appendChild(b);
  });
  filter("all");

  /* ---------- CONTACT ---------- */
  const form = $("#contact-form");
  const status = $("#form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    const required = [...form.querySelectorAll("[required]")];
    const bad = required.find((el) => (el.type === "checkbox" ? !el.checked : !el.value.trim()) || !el.checkValidity());
    required.forEach((el) => el.closest(".field, .agree")?.classList.toggle("invalid", el === bad));
    if (bad) {
      status.textContent = bad.name === "agree" ? "개인정보 수집 및 이용에 동의해 주세요." : "필수 항목(*)을 올바르게 입력해 주세요.";
      status.classList.add("error");
      bad.focus();
      return;
    }

    const data = new FormData(form);
    const services = data.getAll("service").join(", ") || "-";
    const btn = form.querySelector(".btn-submit");

    if (cfg.formEndpoint) {
      btn.disabled = true; btn.textContent = "보내는 중…";
      try {
        data.set("service", services);
        const res = await fetch(cfg.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = "문의가 접수되었습니다. 확인 후 연락드리겠습니다.";
        status.classList.add("ok");
      } catch {
        status.textContent = `전송에 실패했습니다. ${cfg.email} 로 직접 메일 주세요.`;
        status.classList.add("error");
      } finally {
        btn.disabled = false; btn.textContent = "문의 보내기";
      }
      return;
    }

    // 전송 주소가 없으면 메일 앱으로
    const body = [
      `회사명/아티스트명: ${data.get("company") || "-"}`,
      `의뢰자 성함: ${data.get("name")}`,
      `이메일: ${data.get("email")}`,
      `연락처: ${data.get("phone") || "-"}`,
      `필요한 작업: ${services}`,
      `링크: ${data.get("link") || "-"}`,
      "",
      data.get("message"),
    ].join("\n");
    const subject = `[작업 문의] ${data.get("company") || data.get("name")}`;
    window.location.href = `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "메일 앱이 열리면 내용을 확인하고 보내 주세요.";
    status.classList.add("ok");
  });

  /* ---------- FOOTER ---------- */
  const fl = $("#footer-links");
  if (cfg.email) {
    const m = document.createElement("a");
    m.href = `mailto:${cfg.email}`; m.textContent = cfg.email;
    fl.appendChild(m);
  }
  (cfg.links || []).filter((l) => l.url).forEach((l) => {
    const a = document.createElement("a");
    a.href = l.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = l.label;
    fl.appendChild(a);
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- REVEAL ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
