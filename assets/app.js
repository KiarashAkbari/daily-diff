(() => {
  const T = {
    en: { kicker: "// AI ENGINEERING SIGNAL", skippedTitle: "// FILTERED OUT", why: "Why it matters",
      foot: "One commit a day, 07:00 Tehran. No hype, sources on every story.",
      stories: n => `${n} ${n === 1 ? "story" : "stories"}`, empty: "First edition lands at 07:00 Tehran time.",
      conf: { confirmed: "Confirmed", early: "Early", disputed: "Disputed" }, edition: "Edition" },
    fa: { kicker: "// سیگنال مهندسی هوش مصنوعی", skippedTitle: "// فیلترشده", why: "چرا مهم است",
      foot: "هر روز یک کامیت، ساعت ۷ صبح به وقت تهران. بدون هیاهو، با منبع برای هر خبر.",
      stories: n => `${n.toLocaleString("fa-IR")} خبر`, empty: "اولین شماره ساعت ۷ صبح به وقت تهران منتشر می‌شود.",
      conf: { confirmed: "تأییدشده", early: "اولیه", disputed: "محل بحث" }, edition: "شماره" }
  };
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let lang = localStorage.getItem("dd-lang") || "en";
  let index = [], current = null;

  const pick = v => (v && typeof v === "object") ? (v[lang] ?? v.en ?? "") : (v ?? "");
  const fmtDate = (d, style = "long") => {
    const dt = new Date(d + "T12:00:00Z");
    const loc = lang === "fa" ? "fa-IR-u-ca-persian" : "en-GB";
    return style === "long"
      ? dt.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
      : dt.toLocaleDateString(loc, { day: "numeric", month: "short", timeZone: "UTC" });
  };

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.querySelectorAll(".seg button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = T[lang][el.dataset.i18n]);
    renderDays(); render();
  }

  function renderDays() {
    $("days").innerHTML = index.map(d =>
      `<a href="#${d}" class="${current && current.date === d ? "on" : ""}">${esc(fmtDate(d, "short"))}</a>`).join("");
  }

  function render() {
    const t = T[lang];
    if (!current) {
      $("date").textContent = "daily-diff";
      $("summary").textContent = "";
      $("meta").innerHTML = "";
      $("stories").innerHTML = `<div class="empty">${esc(t.empty)}</div>`;
      $("skipped").hidden = true;
      return;
    }
    $("ver").textContent = "v" + index.length;
    $("date").textContent = fmtDate(current.date);
    $("summary").textContent = pick(current.summary);
    const n = current.stories.length;
    $("meta").innerHTML = `<span><b>●</b> ${esc(t.edition)} ${esc(lang === "fa" ? (index.length - index.indexOf(current.date)).toLocaleString("fa-IR") : "#" + (index.length - index.indexOf(current.date)))}</span><span>${esc(t.stories(n))}</span>`;
    $("stories").innerHTML = current.stories.map((s, i) => `
      <article class="story">
        <div class="row">
          <span class="num">${String(i + 1).padStart(2, "0")}</span>
          <span class="cat">${esc(pick(s.category))}</span>
          <span class="conf ${esc(s.confidence)}">${esc(t.conf[s.confidence] || s.confidence)}</span>
        </div>
        <h2>${esc(pick(s.title))}</h2>
        <p>${esc(pick(s.body))}</p>
        <p class="why"><span class="k">${esc(t.why)}</span>${esc(pick(s.why))}</p>
        <div class="src" dir="ltr">${(s.sources || []).map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)} ↗</a>`).join("")}</div>
      </article>`).join("");
    const sk = pick(current.skipped);
    $("skipped").hidden = !sk;
    $("skippedText").textContent = sk;
  }

  async function load(date) {
    try {
      const r = await fetch(`data/editions/${date}.json`, { cache: "no-cache" });
      if (!r.ok) throw 0;
      current = await r.json();
    } catch { current = null; }
    renderDays(); render(); window.scrollTo({ top: 0 });
  }

  document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang; localStorage.setItem("dd-lang", lang); applyLang();
  }));
  window.addEventListener("hashchange", () => { const d = location.hash.slice(1); if (index.includes(d)) load(d); });

  (async () => {
    try {
      const r = await fetch("data/index.json", { cache: "no-cache" });
      index = (await r.json()).editions || [];
    } catch { index = []; }
    index.sort().reverse();
    applyLang();
    const want = location.hash.slice(1);
    if (index.length) load(index.includes(want) ? want : index[0]);
  })();
})();
