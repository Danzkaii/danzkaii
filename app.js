(() => {
  const S = window.SITE, I = window.ICONS;
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const OUT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  const icon = (n) => `<svg class="brand" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
  const ext = 'target="_blank" rel="noopener"';
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
  let lang = store.get("lang") || ((navigator.language || "").toLowerCase().startsWith("id") ? "id" : "en");
  const t = (o) => o[lang], ui = (k) => S.ui[lang][k];

  /* ---------- Smooth scroll: one clock drives both Lenis and GSAP ---------- */
  // Lenis turns smoothing off when Windows animation effects are off, so keep it on here
  const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1.05, respectReducedMotion: false });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  /* ---------- Content ---------- */
  const words = (s) => s.split(" ").map((w) => `<span class="w"><span>${w}</span></span>`).join(" ");
  function render() {
    root.lang = lang;
    $$("[data-t]").forEach((e) => { const v = ui(e.dataset.t); e.classList.contains("split") ? (e.innerHTML = words(v)) : (e.textContent = v); });
    $$("[data-ph]").forEach((e) => (e.placeholder = ui(e.dataset.ph)));
    $$("#lang span").forEach((e) => e.classList.toggle("on", e.dataset.l === lang));
    [["#lang", "langLabel"], ["#burger", "menu"], ["#chatBtn", "chatOpen"], ["#chatClose", "close"], ["#chatIn", "chatPh"]].forEach(([s, k]) => $(s).setAttribute("aria-label", ui(k)));
    $("#bio").textContent = t(S.bio);
    $("#words").innerHTML = t(S.statement).split(" ").map((w) => `<span>${w}</span>`).join(" ");
    $("#note").textContent = t(S.statementNote);
    $("#track").innerHTML = `<div class="lead"><h2 class="split">${words(ui("projectsTitle"))}</h2></div>` + S.websites.map((p) => `<a class="work" href="${p.url}" ${ext}>
      <div class="frame"><img src="${p.img}" alt="" width="1120" height="630"></div>
      <div><h3>${p.name}</h3><p>${t(p.text)}</p><span class="go">${OUT}</span></div></a>`).join("");
    $$(".sat").forEach((e) => e.remove());
    $("#system").insertAdjacentHTML("beforeend", S.maps.map((m) => `<a class="sat" href="${m.url}" ${ext} aria-label="${m.name}, ${m.visits} ${ui("visits")}. ${t(m.text)}"><img src="${m.img}" alt="" width="768" height="432"></a>`).join(""));
    $("#steps").innerHTML = S.journey.map((j) => `<li><time>${t(j.date)}</time><h3>${t(j.title)}</h3><p>${t(j.text)}</p><div class="tags">${j.tags.join(", ")}</div></li>`).join("");
    const all = S.stack.flatMap((g) => g.items), half = Math.ceil(all.length / 2);
    $("#rows").innerHTML = [all.slice(0, half), all.slice(half)].map((r) => {
      const ul = (h) => `<ul${h ? ' aria-hidden="true"' : ""}>${r.map(([n, l]) => `<li>${icon(n)}${l}</li>`).join("")}</ul>`;
      return `<div class="rowline">${ul()}${ul(1)}</div>`;
    }).join("");
    const list = (h, a) => `<div><h3>${h}</h3><ul>${a.map(([n, u]) => `<li><a href="${u}"${u.startsWith("#") ? "" : " " + ext}>${n}</a></li>`).join("")}</ul></div>`;
    $("#cols").innerHTML = list(ui("menu"), [[ui("navAbout"), "#about"], [ui("navProjects"), "#projects"], [ui("navJourney"), "#journey"], [ui("navContact"), "#contact"]])
      + list(ui("websites"), S.websites.map((p) => [p.name, p.url])) + list(ui("maps"), S.maps.map((p) => [p.name, p.url]))
      + list(ui("find"), [["GitHub", S.github], ["Discord", S.discord]]);
    $("#status").textContent = "";
    resetChat();
  }
  $("#mail").textContent = S.email; $("#mail").href = "mailto:" + S.email;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Motion ---------- */
  const spots = {}; // where each menu link lands
  let ctx, mm, showMap = () => {};
  function build() {
    mm = gsap.matchMedia();
    ctx = gsap.context(() => {
      // Hero to statement: letters part, the moon swallows the screen, words light up
      const moon = $("#moon"), stage = $("#home");
      const cover = () => (Math.hypot(innerWidth, innerHeight) / moon.offsetWidth) * 1.12;
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top top", end: "+=330%", pin: true, scrub: true, invalidateOnRefresh: true } });
      tl.to("#intro", { autoAlpha: 0, y: -40, duration: 0.5 }, 0)
        .to("#mega span", { x: (i) => [-0.62, -0.3, 0.08][i] * innerWidth, y: (i) => [-0.12, -0.75, -1.1][i] * innerHeight, rotation: (i) => [-14, 9, 22][i], duration: 1.5, ease: "power2.in" }, 0.1)
        .to(moon, { x: () => innerWidth / 2 - (moon.offsetLeft + moon.offsetWidth / 2), y: () => innerHeight / 2 - (moon.offsetTop + moon.offsetHeight / 2), scale: cover, duration: 2, ease: "power2.inOut" }, 0.15)
        .to("#figure", { yPercent: 135, scale: 1.4, duration: 1.4, ease: "power2.in" }, 0.15)
        .to("#ground", { yPercent: 105, duration: 1.2, ease: "power2.in" }, 0.35)
        .to("#flood", { opacity: 1, duration: 0.6 }, 1.55)
        .set("#statement", { visibility: "visible" }, 1.7)
        .fromTo("#words span", { opacity: 0.13 }, { opacity: 1, duration: 0.35, stagger: 0.07 }, 1.95)
        .fromTo("#note", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, ">-0.2")
        .to({}, { duration: 0.6 });
      spots.home = () => 0;
      spots.about = () => tl.scrollTrigger.start + (tl.scrollTrigger.end - tl.scrollTrigger.start) * 0.9;

      // Websites
      mm.add("(min-width: 900px)", () => {
        const track = $("#track"), dist = () => track.scrollWidth - innerWidth;
        const move = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: "#projects", start: "top top", end: () => "+=" + dist(), pin: true, scrub: true, invalidateOnRefresh: true } });
        $$(".work").forEach((w) => gsap.fromTo(w.querySelector("img"), { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: w, containerAnimation: move, start: "left right", end: "right left", scrub: true } }));
        spots.projects = () => move.scrollTrigger.start;
      });
      mm.add("(max-width: 899px)", () => {
        spots.projects = () => $("#projects").getBoundingClientRect().top + scrollY;
        $$(".work").forEach((w) => gsap.from(w, { y: 70, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: w, start: "top 88%" } }));
      });

      // Roblox maps in orbit
      const sats = $$(".sat"), n = sats.length, set = sats.map((s) => ({ el: s, img: s.firstChild }));
      let front = -1;
      const place = (p) => {
        const R = Math.min(innerWidth * (innerWidth < 900 ? 0.62 : 0.4), 640), turn = p * (n - 1);
        let best = 0, bz = -2;
        set.forEach((s, i) => {
          const a = ((i - turn) / n) * Math.PI * 2, c = Math.cos(a), x = Math.sin(a) * R;
          if (c > bz) { bz = c; best = i; }
          s.el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${(c * innerHeight * 0.075).toFixed(1)}px,${(c * R * 0.62).toFixed(1)}px) rotateZ(${(Math.sin(a) * 7).toFixed(2)}deg)`;
          s.img.style.opacity = (0.32 + 0.68 * Math.pow((c + 1) / 2, 1.4)).toFixed(3);
        });
        if (best !== front) {
          front = best; const m = S.maps[best];
          $("#now b").textContent = m.name; $("#now p").textContent = `${m.visits} ${ui("visits")}. ${t(m.text)}`;
          gsap.fromTo("#now b, #now p", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power3.out", overwrite: true });
        }
      };
      place(0);
      // Hold briefly on each map, then glide to the next
      const ease = (p) => { const k = p * (n - 1), f = Math.floor(k), r = k - f; return Math.min(1, (f + r * r * r * (r * (6 * r - 15) + 10)) / (n - 1)); };
      const orb = ScrollTrigger.create({ trigger: "#orbit", start: "top top", end: "bottom bottom", onUpdate: (s) => place(ease(s.progress)), onRefresh: (s) => place(ease(s.progress)) });
      showMap = (i) => lenis.scrollTo(orb.start + (orb.end - orb.start) * (i / (n - 1)), { duration: 0.9 });
      sats.forEach((s, i) => s.addEventListener("focus", () => s.matches(":focus-visible") && showMap(i)));
      gsap.fromTo(".core", { rotation: -30, scale: 0.7 }, { rotation: 40, scale: 1, ease: "none", scrollTrigger: { trigger: "#orbit", start: "top bottom", end: "bottom bottom", scrub: true } });

      // Moon phases
      const path = $("#litPath");
      const phase = (k) => path.setAttribute("d", `M0 -100A100 100 0 0 1 0 100A${(Math.abs(1 - 2 * k) * 100).toFixed(2)} 100 0 0 ${k < 0.5 ? 0 : 1} 0 -100Z`);
      phase(0.08);
      ScrollTrigger.create({ trigger: "#steps", start: "top 40%", end: "bottom 85%", onUpdate: (s) => phase(0.08 + s.progress * 0.92), onRefresh: (s) => phase(0.08 + s.progress * 0.92) });
      $$("#steps li").forEach((li) => ScrollTrigger.create({ trigger: li, start: "top 62%", end: "bottom 38%", toggleClass: "on" }));
      spots.journey = () => $("#journey").getBoundingClientRect().top + scrollY;
      spots.contact = () => $("#contact").getBoundingClientRect().top + scrollY - 20;

      // Tool names drift, and speed up with the scroll
      const rows = $$(".rowline").map((r, i) => gsap.fromTo(r, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 38, ease: "none", repeat: -1, paused: true }));
      const speed = { v: 1 }, push = gsap.quickTo(speed, "v", { duration: 0.6, ease: "power2", onUpdate: () => rows.forEach((r) => r.timeScale(speed.v)) });
      ScrollTrigger.create({ trigger: "#stack", start: "top bottom", end: "bottom top", onToggle: (s) => rows.forEach((r) => r.paused(!s.isActive)), onUpdate: (s) => push(1 + Math.min(7, Math.abs(s.getVelocity()) / 350)) });
      ScrollTrigger.addEventListener("scrollEnd", calm); function calm() { push(1); }

      // Headings rise word by word
      $$("h2.split").forEach((h) => gsap.from(h.querySelectorAll(".w > span"), { yPercent: 115, rotation: 5, duration: 1, stagger: 0.07, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 86%" } }));
      gsap.from("#form > *", { y: 50, opacity: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: "#form", start: "top 82%" } });

      // Footer: the moon rises again behind the name
      gsap.fromTo("#moon2", { yPercent: 75, rotation: -25 }, { yPercent: 0, rotation: 8, ease: "none", scrollTrigger: { trigger: "#footer", start: "top 70%", end: "bottom bottom", scrub: true } });
      gsap.fromTo("#mega2 span", { yPercent: (i) => [90, 125, 160][i] }, { yPercent: 0, ease: "power1.out", stagger: 0.06, scrollTrigger: { trigger: ".set", start: "top 98%", end: "bottom bottom", scrub: true } });

      // Menu highlight
      [["home", "#home"], ["projects", "#projects"], ["projects", "#orbit"], ["journey", "#journey"], ["contact", "#contact"]].forEach(([id, el]) => ScrollTrigger.create({ trigger: el, start: "top 50%", end: () => "+=" + ($(el).parentElement.classList.contains("pin-spacer") ? $(el).parentElement.offsetHeight : $(el).offsetHeight), onToggle: (s) => s.isActive && mark(id) }));
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => {
        $("#chatBtn").classList.toggle("show", s.scroll() > innerHeight * 0.5);
        $("#nav").classList.toggle("away", s.direction === 1 && s.scroll() > 200 && !$("#menu").classList.contains("open"));
        if (s.scroll() < tl.scrollTrigger.end) mark(tl.progress() > 0.45 ? "about" : "home");
      } });
    });
    ScrollTrigger.sort(); ScrollTrigger.refresh();
  }
  let marked;
  function mark(id) { if (id === marked) return; marked = id; $$("#menu a").forEach((a) => { const on = a.hash === "#" + id; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); }); }

  // Opening: eclipse clears, then the name rises from the horizon
  function opening() {
    gsap.timeline({ defaults: { ease: "power4.out" } })
      .fromTo(".eclipse", { xPercent: 0, x: 0 }, { xPercent: 112, duration: 2.4, ease: "power2.inOut" }, 0)
      .fromTo(".glow", { opacity: 0 }, { opacity: 1, duration: 2, ease: "power1.in" }, 0.5)
      .fromTo("#mega b", { yPercent: 115 }, { yPercent: 0, duration: 1.5, stagger: 0.12 }, 0.75)
      .from("#figure img", { yPercent: 28, duration: 1.9, ease: "power3.out" }, 0.2)
      .from("#intro > *", { y: 34, opacity: 0, duration: 1, stagger: 0.12 }, 1.35)
      .from("#nav > *", { y: -30, opacity: 0, duration: 0.8, stagger: 0.06, clearProps: "all" }, 1.4);
    gsap.to(".disc img", { rotation: 360, duration: 260, ease: "none", repeat: -1 });
  }

  // Role line rolls to the next one
  let ri = 0;
  const role = () => { $("#role").textContent = t(S.roles)[ri % 3]; };
  setInterval(() => { if (document.hidden || scrollY > innerHeight) return; gsap.to("#role", { yPercent: -110, duration: 0.45, ease: "power3.in", onComplete: () => { ri++; role(); gsap.fromTo("#role", { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power3.out" }); } }); }, 2600);

  // Mouse depth and magnetic buttons
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const q = (s, p) => gsap.quickTo(s, p, { duration: 0.9, ease: "power3" });
    const layers = [[q(".disc", "x"), q(".disc", "y"), 26], [q(".figure img", "x"), q(".figure img", "y"), -14], [q(".stars", "x"), q(".stars", "y"), 12]];
    addEventListener("pointermove", (e) => { if (scrollY > innerHeight) return; const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; layers.forEach(([a, b, d]) => { a(x * d); b(y * d * 0.6); }); }, { passive: true });
    $$(".mag").forEach((m) => {
      const x = gsap.quickTo(m, "x", { duration: 0.5, ease: "power3" }), y = gsap.quickTo(m, "y", { duration: 0.5, ease: "power3" });
      let r; m.addEventListener("pointerenter", () => { r = m.getBoundingClientRect(); });
      m.addEventListener("pointermove", (e) => { if (r) { x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.4); } });
      m.addEventListener("pointerleave", () => { x(0); y(0); });
    });
  }

  /* ---------- Links, menu, language ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]'), go = a && spots[a.hash.slice(1)];
    if (go) { e.preventDefault(); lenis.scrollTo(go(), { duration: 1.6, easing: (x) => 1 - Math.pow(1 - x, 4) }); history.replaceState(null, "", a.hash); }
    if (a || !e.target.closest("#nav")) closeMenu();
  });
  function closeMenu() { $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false"); }
  $("#burger").onclick = () => $("#burger").setAttribute("aria-expanded", $("#menu").classList.toggle("open"));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());
  $("#nav").addEventListener("focusin", () => $("#nav").classList.remove("away"));
  $("#lang").onclick = () => {
    lang = lang === "en" ? "id" : "en"; store.set("lang", lang);
    const y = scrollY; mm.revert(); ctx.revert(); render(); role(); build(); lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true });
  };
  $("#copy").onclick = async () => {
    const b = $("#copy"); try { await navigator.clipboard.writeText(S.email); b.textContent = ui("copied"); setTimeout(() => (b.textContent = ui("copy")), 1800); } catch { location.href = "mailto:" + S.email; }
  };

  /* ---------- Contact form ---------- */
  $("#form").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target, d = new FormData(f), st = $("#status"), btn = f.querySelector("button");
    if (!S.formspreeId) {
      location.href = `mailto:${S.email}?subject=${encodeURIComponent("Portfolio: " + d.get("name"))}&body=${encodeURIComponent(`${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`)}`;
      st.textContent = ui("opened"); return;
    }
    btn.disabled = true; btn.textContent = ui("sending");
    try {
      const r = await fetch("https://formspree.io/f/" + S.formspreeId, { method: "POST", body: d, headers: { Accept: "application/json" } });
      if (!r.ok) throw 0;
      f.reset(); st.textContent = ui("sent");
    } catch { st.textContent = ui("failed"); }
    btn.disabled = false; btn.textContent = ui("send");
  };

  /* ---------- Chat: real AI when data.js has aiUrl, prepared answers otherwise ---------- */
  const chat = $("#chat"), log = $("#log"), quick = $("#quick");
  let turns = [], busy = false, session = 0;
  const say = (text, cls) => { const p = document.createElement("p"); if (cls) p.className = cls; p.textContent = text; log.append(p); log.scrollTop = log.scrollHeight; return p; };
  function resetChat() {
    session++; turns = []; busy = false; chat.classList.remove("busy");
    log.textContent = ""; say(ui("chatHello"));
    if (S.aiUrl) $(".chat-head small").textContent = ui("chatSubAi");
    quick.innerHTML = S.chat.map((c, i) => c.ask ? `<button type="button" data-i="${i}">${t(c.ask)}</button>` : "").join("");
    quick.scrollLeft = 0;
  }
  function prepared(q) {
    const ws = q.toLowerCase().match(/[\p{L}\d]+/gu) || [];
    let best = null, score = 0;
    S.chat.forEach((c) => { const n = c.keys.filter((k) => ws.some((w) => w === k || (k.length > 3 && w.startsWith(k)))).length; if (n > score) { best = c; score = n; } });
    return best && t(best.answer);
  }
  async function askAi(q) {
    const r = await fetch(S.aiUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lang, messages: [...turns, { role: "user", content: q }] }), signal: AbortSignal.timeout(25000) });
    if (r.status === 429) return { text: ui("chatSlow") };
    if (!r.ok) throw new Error(r.status);
    const text = (await r.json()).reply.replace(/\*\*|`/g, "");
    return { text, ai: true };
  }
  async function send(q) {
    if (busy) return;
    busy = true; chat.classList.add("busy"); say(q, "me");
    const mine = session, wait = say("", "wait");
    wait.innerHTML = "<i></i><i></i><i></i>"; wait.setAttribute("aria-label", ui("chatTyping"));
    let res;
    if (S.aiUrl) { try { res = await askAi(q); } catch { res = { text: prepared(q) || ui("chatDown") }; } }
    else { await new Promise((r) => setTimeout(r, 450)); res = { text: prepared(q) || ui("chatMiss") }; }
    if (mine !== session) return; // language changed meanwhile
    wait.remove(); say(res.text);
    if (res.ai) turns = [...turns, { role: "user", content: q }, { role: "assistant", content: res.text }].slice(-8);
    busy = false; chat.classList.remove("busy");
  }
  $("#chatForm").onsubmit = (e) => { e.preventDefault(); const q = $("#chatIn").value.trim(); if (q && !busy) { $("#chatIn").value = ""; send(q); } };

  // Suggested questions: mouse wheel and drag move them sideways, touch works natively
  let grab = null, dragged = false;
  quick.addEventListener("wheel", (e) => { const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; quick.scrollLeft += d; e.preventDefault(); }, { passive: false });
  quick.addEventListener("pointerdown", (e) => { dragged = false; if (e.pointerType === "mouse" && e.button === 0) grab = { x: e.clientX, left: quick.scrollLeft }; });
  addEventListener("pointermove", (e) => { if (!grab) return; const d = e.clientX - grab.x; if (Math.abs(d) > 5) dragged = true; if (dragged) quick.scrollLeft = grab.left - d; });
  addEventListener("pointerup", () => { grab = null; });
  quick.onclick = (e) => { const c = S.chat[e.target.dataset.i]; if (c && !dragged) send(t(c.ask)); };
  $("#chatBtn").onclick = () => { chat.showModal(); lenis.stop(); };
  $("#chatClose").onclick = () => chat.close();
  chat.onclick = (e) => { if (e.target === chat) chat.close(); }; // no return value: "false" would cancel every click inside
  chat.onclose = () => lenis.start();

  /* ---------- Start ---------- */
  render(); role(); build(); opening();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener("load", () => {
    // Decode pictures one by one after the opening, so none of them stalls the scroll later
    setTimeout(async () => { for (const i of [...document.images]) { try { await i.decode(); } catch { /* replaced by a language switch */ } await new Promise((r) => setTimeout(r, 60)); } }, 2600);
    ScrollTrigger.refresh();
    const go = spots[location.hash.slice(1)]; if (go) lenis.scrollTo(go(), { immediate: true });
  });
})();
