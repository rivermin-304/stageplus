(() => {
  const tracks = window.TRACKS || [];
  const list = document.getElementById("track-list");
  const audio = document.getElementById("audio");
  const player = document.getElementById("player");
  const toggle = document.getElementById("player-toggle");
  const titleEl = document.getElementById("player-title");
  const fill = document.getElementById("player-fill");
  const progress = document.getElementById("player-progress");
  const timeEl = document.getElementById("player-time");
  let current = -1;

  const fmt = (s) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };

  // 트랙 목록 렌더링
  tracks.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "track reveal";
    const cover = document.createElement("div");
    cover.className = "track-cover";
    if (t.cover) cover.style.setProperty("--cover", `url("${t.cover}")`);
    cover.textContent = t.cover ? "" : "♪";

    const info = document.createElement("div");
    const title = document.createElement("div");
    title.className = "track-title";
    title.textContent = t.title;
    const meta = document.createElement("div");
    meta.className = "track-meta";
    meta.textContent = t.src ? `${t.year}` : `${t.year} · 준비 중`;
    info.append(title, meta);

    const genre = document.createElement("span");
    genre.className = "track-genre";
    genre.textContent = t.genre;
    const len = document.createElement("span");
    len.className = "track-len";
    len.textContent = t.length;

    li.append(cover, info, genre, len);
    li.addEventListener("click", () => play(i));
    list.appendChild(li);
  });

  function play(i) {
    const t = tracks[i];
    player.hidden = false;
    titleEl.textContent = t.title;
    document.querySelectorAll(".track").forEach((el, j) => el.classList.toggle("active", j === i));

    if (!t.src) {
      audio.pause();
      audio.removeAttribute("src");
      toggle.textContent = "▶";
      titleEl.textContent = `${t.title} — 음원 준비 중`;
      current = i;
      return;
    }
    if (current !== i) {
      audio.src = t.src;
      current = i;
    }
    audio.play();
  }

  toggle.addEventListener("click", () => {
    if (!audio.src) return;
    audio.paused ? audio.play() : audio.pause();
  });
  audio.addEventListener("play", () => (toggle.textContent = "❚❚"));
  audio.addEventListener("pause", () => (toggle.textContent = "▶"));
  audio.addEventListener("timeupdate", () => {
    fill.style.width = `${(audio.currentTime / audio.duration) * 100 || 0}%`;
    timeEl.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener("ended", () => {
    const next = tracks.findIndex((t, j) => j > current && t.src);
    if (next !== -1) play(next);
  });
  progress.addEventListener("click", (e) => {
    if (!audio.duration) return;
    const r = progress.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });

  // YouTube 임베드
  document.querySelectorAll(".video").forEach((el) => {
    const id = el.dataset.id;
    if (!id) { el.textContent = "영상 준비 중"; return; }
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
    f.title = "YouTube video";
    f.allow = "accelerometer; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    f.loading = "lazy";
    el.appendChild(f);
  });

  // 스크롤 등장 애니메이션
  document.querySelectorAll(".section-head, .about, .video-grid, .contact").forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  document.getElementById("year").textContent = new Date().getFullYear();
})();
