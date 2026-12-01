/* Skill-Swap prototype · vanilla JS, no build step. Synthetic data from data.js. */
(() => {
  "use strict";
  const D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app"), sheet = $("#sheet"), overlay = $("#overlay"), toastEl = $("#toast"), tabbar = $("#tabbar"), device = $(".device");
  const KEY = "skillswap-demo-v3";
  const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

  // Teammate star ratings (double-blind; only people who finished a team pact together can rate each other)
  const RATINGS = {
    kavya: { avg: 4.9, n: 7, rel: 5.0, com: 4.8, skill: 4.9 },
    meera: { avg: 4.8, n: 9, rel: 4.8, com: 4.9, skill: 4.7 },
    arjun: { avg: 4.5, n: 12, rel: 4.4, com: 4.3, skill: 4.8 },
    sana: { avg: 4.7, n: 4, rel: 4.8, com: 4.5, skill: 4.8 },
    rohan: { avg: 4.6, n: 3, rel: 4.5, com: 4.9, skill: 4.4 },
    tara: null,
    dev: { avg: 4.2, n: 6, rel: 3.9, com: 4.3, skill: 4.4 },
    rahul: { avg: 4.6, n: 5, rel: 4.7, com: 4.6, skill: 4.5 },
  };
  // warm backdrop for each person: the whole screen shifts to these as you browse
  const WARM = { aarav: 0, kavya: 2, meera: 4, arjun: 1, sana: 3, rohan: 2, tara: 3, dev: 4, rahul: 0 };
  const TAB_BG = { projects: 1, inbox: 2, teams: 3, me: 4 };
  const REPLIES = {
    default: ["Sounds good! I can give about 6 hours a week.", "Should we lock roles with a team pact? Saves the awkward bit later.", "Deal. Send the pact over."],
    arjun: ["I can own the backend and deployment.", "Shall we put it in a team pact? I've been burned by 'we'll figure it out' before.", "Send it, I'll sign."],
  };
  const ICON = {
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 4.5-8 12-9-1 7.5-5 11-9 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/>',
    heart: '<path d="M12 20s-7-4.4-9.3-8.8A5.2 5.2 0 0 1 12 6.2a5.2 5.2 0 0 1 9.3 5C19 15.6 12 20 12 20z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    pact: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1-4 4-6 7.5-6s6.5 2 7.5 6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    hand: '<path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 10V5a1.5 1.5 0 0 1 3 0v5M13 10V6a1.5 1.5 0 0 1 3 0v6M16 11a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.5 14a1.5 1.5 0 0 1 2.4-1.8L7 13.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>', send: '<path d="M4 12h15M13 6l6 6-6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', chat: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/>',
    bell: '<path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.8V3.5a1.5 1.5 0 0 0-3 0v.7A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/>',
  };
  const svg = (k, attrs = "") => `<svg viewBox="0 0 24 24" ${attrs}>${ICON[k]}</svg>`;
  const MODE_ICON = { Hackathon: "spark", "Course project": "book", Startup: "rocket", Research: "flask" };

  /* ------------------------------------------------------------ state */
  const fresh = () => ({
    onboarded: false, onb: 0,
    me: JSON.parse(JSON.stringify(D.me)),
    myRating: { avg: 4.8, n: 5, rel: 4.9, com: 4.7, skill: 4.8 },
    ratings: JSON.parse(JSON.stringify(RATINGS)),
    deck: D.people.filter((p) => !D.matches.some((m) => m.with === p.id)).map((p) => p.id),
    passed: [], sent: [], incoming: JSON.parse(JSON.stringify(D.incoming)),
    matches: JSON.parse(JSON.stringify(D.matches)), teams: [], projects: JSON.parse(JSON.stringify(D.projects)),
    tab: "discover", view: null, progress: 0, inboxTab: "likes", replyIdx: {},
  });
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };
  // deep links for demos: ?tab=discover|projects|inbox|teams|me (skips onboarding), ?reset=1, ?inbox=likes|matches|sent
  const qp = new URLSearchParams(location.search);
  if (qp.get("reset")) S = fresh();
  if (qp.get("tab")) { S.onboarded = true; S.tab = qp.get("tab"); S.view = null; if (S.progress < 1) S.progress = 1; }
  if (qp.get("inbox")) S.inboxTab = qp.get("inbox");

  const person = (id) => (id === "me" || id === S.me.id ? S.me : D.people.find((p) => p.id === id));
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const first = (p) => p.name.split(" ")[0];
  const inter = (a, b) => a.filter((x) => b.includes(x));

  /* ------------------------------------------------------------ matching: reciprocal and explainable */
  const LEVEL = { Explore: 0, Serious: 1, "All-in": 2 };
  function oneWay(a, b) {
    const C = a.need.length ? inter(a.need, b.bring).length / a.need.length : 0;
    const both = a.days.filter((d, i) => d && b.days[i]).length, mine = a.days.filter(Boolean).length || 1;
    const gap = Math.abs(LEVEL[a.commitment] - LEVEL[b.commitment]);
    const I = inter(a.interests || [], b.interests || []).length ? 1 : 0.3;
    const Mu = (b.mutual || a.mutual || []).length ? 1 : 0;
    return 0.35 * C + 0.25 * (both / mine) + 0.15 * (gap === 0 ? 1 : gap === 1 ? 0.5 : 0) + 0.15 * I + 0.10 * Mu;
  }
  function match(p) {
    const s1 = oneWay(S.me, p), s2 = oneWay(p, S.me);
    const r = s1 + s2 ? (2 * s1 * s2) / (s1 + s2) : 0;
    const why = [];
    const gives = inter(S.me.need, p.bring), takes = inter(p.need, S.me.bring);
    if (gives.length) why.push(`Brings ${gives.join(" and ")}, which you need`);
    if (takes.length) why.push(`Needs your ${takes.join(" and ")}`);
    const both = S.me.days.map((d, i) => d && p.days[i]).filter(Boolean).length;
    if (both >= 2) why.push(`Free on ${both} of the same days as you`);
    if ((p.mutual || []).length) why.push(`You both know ${p.mutual.join(" and ")}`);
    if (p.commitment === S.me.commitment) why.push(`Same commitment level: ${p.commitment}`);
    return { pct: Math.round(48 + 50 * Math.min(1, r)), why: why.slice(0, 4) };
  }

  /* ------------------------------------------------------------ components */
  function stars(r, size = "") {
    if (!r) return `<span class="newtag">New here · no ratings yet</span>`;
    return `<span class="stars ${size}" style="--r:${(r.avg / 5) * 100}%" aria-label="${r.avg} out of 5 stars">★★★★★</span><b class="savg">${r.avg.toFixed(1)}</b><span class="scount">(${r.n})</span>`;
  }
  const av = (p, cls = "") => `<img class="av ${cls}" src="${p.avatar}" alt="${esc(p.name)}">`;
  const chipList = (arr, hl = []) => `<div class="chips">${arr.map((s) => `<span class="chip ${hl.includes(s) ? "on" : ""}">${esc(s)}</span>`).join("")}</div>`;
  const pillrow = (ic, t, d, attrs = "", on = false) =>
    `<button class="pillrow ${on ? "on" : ""}" ${attrs}><span class="ic">${ic.startsWith("<img") ? ic : svg(ic)}</span><span class="grow"><div class="t">${t}</div>${d ? `<div class="d">${d}</div>` : ""}</span></button>`;
  function topbar() {
    const n = S.incoming.length + S.matches.reduce((a, m) => a + (m.unread || 0), 0);
    return `<div class="topbar"><img class="me" src="${S.me.avatar}" alt=""><div class="grow"><span class="who">${S.me.name}</span><span class="sub2">${S.me.mode} mode</span></div>
      <button class="bell" data-act="tab" data-tab="inbox" aria-label="Inbox">${svg("bell")}<i class="badge">${n || ""}</i></button></div>`;
  }
  function matrix(p) {
    return `<div class="matrix">${DAYS.map((d, i) => `<div><i class="${p.days[i] && S.me.days[i] ? "both" : p.days[i] ? "on" : ""}"></i>${d}</div>`).join("")}</div>`;
  }
  function passport(p, r) {
    const ps = p.passport;
    return `<div class="glass passport">
      <div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="t1">Teammate rating</div><div class="t2">${r ? `From ${r.n} people who finished a project with ${p.id === S.me.id ? "you" : first(p)}` : "No finished projects yet"}</div></div>
      ${r ? `<div class="bigstar"><span>★</span>${r.avg.toFixed(1)}</div>` : '<span class="newtag">New</span>'}</div>
      ${r ? `<div class="subs">${[["Reliability", r.rel], ["Communication", r.com], ["Skill", r.skill]].map(([k, v]) => `<div><span>${k}</span><i style="--w:${(v / 5) * 100}%"></i><b>${v.toFixed(1)}</b></div>`).join("")}</div>`
        : `<p class="hint">Start with a short sprint to build trust.</p>`}
      <div class="pgrid"><div class="stat"><b>${ps.pacts[0]}/${ps.pacts[1]}</b><span>Pacts kept</span></div><div class="stat"><b>${ps.again[1] ? Math.round((ps.again[0] / ps.again[1]) * 100) + "%" : "–"}</b><span>Would team again</span></div><div class="stat"><b>${ps.reply}</b><span>Replies in</span></div></div>
      ${ps.tags.length ? `<div class="chips" style="margin-top:12px">${ps.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>` : ""}</div>`;
  }
  function toast(html, ms = 3200) {
    toastEl.innerHTML = html; toastEl.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove("show"), ms);
  }
  function advance(step) { if (S.progress < step) { S.progress = step; save(); } paintSteps(); }
  function paintSteps() {
    document.querySelectorAll("#demoSteps li").forEach((li) => {
      const n = +li.dataset.step;
      li.className = n < S.progress ? "done" : n === S.progress ? "active" : "";
      li.querySelector("i").textContent = n < S.progress ? "✓" : n + 1;
    });
  }

  /* ------------------------------------------------------------ background colour follows what you look at */
  const amb = $("#ambient"), bg = $("#bg");
  function setAmbient(n) {
    if (n == null) return;
    [amb, bg].forEach((el) => [...el.children].forEach((x, i) => x.classList.toggle("on", i === n)));
  }
  function ambientFor() {
    const v = S.view;
    if (v && (v.type === "chat" || v.type === "pact")) return setAmbient(WARM[v.id]);
    if (v && v.type === "team") { const t = S.teams.find((x) => x.id === v.id); return setAmbient(t ? WARM[t.with] : WARM.aarav); }
    if (S.onboarded && S.tab === "discover") { const c = $("#topCard"); return setAmbient(c ? WARM[c.dataset.id] : WARM.aarav); }
    return setAmbient(S.onboarded && S.tab in TAB_BG ? TAB_BG[S.tab] : WARM.aarav);
  }

  /* ------------------------------------------------------------ router */
  function go(tab, view = null) { S.tab = tab; S.view = view; save(); render(); }
  function render() {
    closeSheet(true);
    if (!S.onboarded) { tabbar.classList.add("hidden"); app.classList.add("full"); app.innerHTML = onboarding(); app.scrollTop = 0; ambientFor(); paintSteps(); return; }
    tabbar.classList.remove("hidden"); app.classList.remove("full");
    const v = S.view;
    if (v && v.type === "chat") app.innerHTML = chatView(v.id);
    else if (v && v.type === "pact") app.innerHTML = pactView(v.id);
    else if (v && v.type === "team") app.innerHTML = teamView(v.id);
    else app.innerHTML = ({ discover, projects, inbox, teams, me }[S.tab] || discover)();
    app.scrollTop = 0;
    if (v && v.type === "chat") { const m = $("#msgs"); m.scrollTop = m.scrollHeight; advance(2); }
    tabbar.querySelectorAll("button").forEach((b) => b.classList.toggle("on", !v && b.dataset.tab === S.tab || (v && b.dataset.tab === S.tab)));
    const unread = S.incoming.length + S.matches.reduce((a, m) => a + (m.unread || 0), 0);
    $("#inboxBadge").textContent = unread || "";
    if (S.tab === "discover" && !v) bindDeck();
    ambientFor(); paintSteps();
  }

  /* ------------------------------------------------------------ onboarding */
  function onboarding() {
    const st = S.onb, me = S.me;
    const prog = `<div class="progress">${[1, 2, 3].map((i) => `<i class="${st >= i ? "on" : ""}"></i>`).join("")}</div>`;
    if (st === 0) return `<section class="splash screen">
      <div class="topbar"><img class="me" src="${me.avatar}" alt=""><div class="grow"><span class="who">Skill-Swap</span><span class="sub2">by Team 07</span></div><span class="bell">${svg("bell")}</span></div>
      <h1 class="brand">Find teammates<br>you can trust.</h1>
      <p class="lead">Not just people with the right skills. People who will actually show up.</p>
      ${pillrow("heart", "Like what they've built", "React to a specific project or answer, not a photo.")}
      ${pillrow("shield", "See who delivers", "Teammates rate each other after every project.")}
      ${pillrow("pact", "Agree before you start", "Roles, hours and check-ins in one quick pact.")}
      <div class="spacer"></div>
      <p class="hint" style="text-align:center;margin-bottom:12px">You'll play Aarav, an ML student building a hackathon team.</p>
      <button class="pill block" data-act="onb-next">Continue</button></section>`;
    if (st === 1) return `<section class="screen">${prog}<h1 class="h1">What are you<br>teaming up for?</h1><p class="sub" style="margin-bottom:22px">Each mode keeps its own matches.</p>
      ${D.modes.map((m) => pillrow(MODE_ICON[m.id], m.id, m.sub, `data-act="pick-mode" data-id="${m.id}"`, me.mode === m.id)).join("")}
      <div class="footer-cta"><button class="pill block" data-act="onb-next">Continue</button></div></section>`;
    if (st === 2) return `<section class="screen">${prog}<h1 class="h1">Your skills</h1><p class="sub">What you bring, and what your team is missing.</p>
      <div class="field"><span class="cap">I can bring</span><div class="chips">${D.skills.map((s) => `<button class="chip ${me.bring.includes(s) ? "on" : ""}" data-act="tog-skill" data-list="bring" data-s="${s}">${s}</button>`).join("")}</div></div>
      <div class="field"><span class="cap">I'm looking for</span><div class="chips">${D.skills.map((s) => `<button class="chip ${me.need.includes(s) ? "on" : ""}" data-act="tog-skill" data-list="need" data-s="${s}">${s}</button>`).join("")}</div></div>
      <div class="footer-cta"><button class="pill block" data-act="onb-next">Continue</button></div></section>`;
    return `<section class="screen">${prog}<h1 class="h1">Your time</h1><p class="sub">Time is the top reason students can't join a team, so it's part of every match.</p>
      <div class="field"><span class="cap">Hours per week</span><div class="bigval" id="hrsVal">${me.hours} h</div><input class="range" type="range" min="2" max="25" value="${me.hours}" data-act="hours" aria-label="Hours per week"></div>
      <div class="field"><span class="cap">Days I'm free</span><div class="week">${DAYS.map((d, i) => `<button class="${me.days[i] ? "on" : ""}" data-act="tog-day" data-i="${i}" aria-label="Day ${i + 1}">${d}</button>`).join("")}</div></div>
      <div class="field"><span class="cap">Commitment</span><div class="seg">${["Explore", "Serious", "All-in"].map((c) => `<button class="${me.commitment === c ? "on" : ""}" data-act="commit" data-c="${c}">${c}</button>`).join("")}</div></div>
      <div class="footer-cta"><button class="pill solid block" data-act="onb-done">Show my matches</button></div></section>`;
  }

  /* ------------------------------------------------------------ discover (swipe left / right) */
  function deckIds() {
    const ids = S.deck.filter((id) => !S.passed.includes(id) && !S.sent.some((s) => s.id === id) && !S.matches.some((m) => m.with === id));
    return ids.sort((a, b) => (person(b).mode === S.me.mode) - (person(a).mode === S.me.mode) || match(person(b)).pct - match(person(a)).pct);
  }
  function discover() {
    const ids = deckIds();
    if (!ids.length) return `<section class="screen">${topbar()}<h1 class="h1">Discover</h1><div class="empty"><div class="glass art">${svg("heart")}</div>
      <h2 class="h2">You've seen everyone for now</h2><p class="sub">New people join every day. Meanwhile, see who liked you or browse projects.</p><br>
      <button class="pill solid" data-act="tab" data-tab="inbox">Open inbox</button><br><br><button class="pill sm" data-act="redeck">Show passed profiles again</button></div></section>`;
    const cards = ids.slice(0, 3).map((id, i) => profileCard(person(id), i)).reverse().join("");
    const top = person(ids[0]);
    return `<section class="screen" style="height:100%;padding-bottom:0">${topbar()}<div class="deck" id="deck" style="height:calc(100% - 92px)">${cards}
      <div class="actions"><button class="no" data-act="pass" aria-label="Pass">${svg("x")}</button>
      <button class="yes" data-act="like" data-id="${top.id}" aria-label="Connect">${svg("heart")}</button>
      <button class="intro" data-act="intro" data-id="${top.id}" aria-label="Ask a mutual friend to introduce you" ${(top.mutual || []).length ? "" : "disabled"}>${svg("hand")}</button></div></div></section>`;
  }
  function profileCard(p, i) {
    const m = match(p), r = S.ratings[p.id];
    const hero = `<div class="hero"><img class="ava" src="${p.avatar}" alt="${esc(p.name)}" draggable="false"><i class="hot"></i>
      <div class="top"><span class="chip soft">${p.mode}</span><span class="matchpill"><i></i>${m.pct}% match</span></div>
      <div class="bottom"><div class="name">${esc(p.name)} <small>${p.age}</small></div><div class="meta">${esc(p.program)} · ${esc(p.campus)}</div><div class="ratingrow">${stars(r)}</div></div></div>`;
    if (i > 0) return `<article class="pcard back${i}" aria-hidden="true"><div class="scroll">${hero}</div></article>`;
    const pr = (k) => p.prompts[k] ? `<div class="prompt"><div class="q">${esc(p.prompts[k].q)}</div><div class="a">${esc(p.prompts[k].a)}</div>
      <button class="heart" data-act="like-prompt" data-id="${p.id}" data-k="${k}" aria-label="Like this answer">${svg("heart")}</button></div>` : "";
    return `<article class="pcard top" id="topCard" data-id="${p.id}"><span class="stamp yes">Connect</span><span class="stamp no">Pass</span><div class="scroll">
      ${hero}
      <div class="why"><div class="t1" style="margin-bottom:10px">Why you match</div><ul>${m.why.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>
      ${pr(0)}
      <div class="sec"><span class="cap">Brings</span>${chipList(p.bring, S.me.need)}</div>
      <div class="sec">${passport(p, r)}</div>
      ${pr(1)}
      <div class="sec"><span class="cap">Proof of work</span>${p.work.map((w) => `<div class="work"><div class="wicon">${esc(w.kind.slice(0, 2))}</div><div><div class="wt">${esc(w.title)}</div><div class="wm">${esc(w.kind)} · ${esc(w.meta)}</div></div>${w.verified ? '<span class="verified">✓ Verified</span>' : ""}</div>`).join("")}</div>
      ${pr(2)}
      <div class="sec"><span class="cap">Free days · ${p.hours} h a week · ${p.commitment}</span>${matrix(p)}<p class="hint">Bright days are days you're both free.</p></div>
      ${(p.mutual || []).length ? `<div class="sec"><div class="mutual"><div><div class="t1">You both know ${esc(p.mutual[0])}</div><div class="t2">A warm intro beats a cold message</div></div><button class="pill sm" data-act="intro" data-id="${p.id}">Ask for intro</button></div></div>` : ""}
      <div class="sec"><span class="cap">Looking for</span>${chipList(p.need, S.me.bring)}</div>
    </div></article>`;
  }
  function bindDeck() {
    const card = $("#topCard"); if (!card) return;
    const hot = card.querySelector(".hot");
    let sx = 0, sy = 0, dx = 0, dragging = false, decided = false;
    card.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; sx = e.clientX; sy = e.clientY; dx = 0; dragging = true; decided = false; card.style.transition = "none"; });
    card.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const mx = e.clientX - sx, my = e.clientY - sy;
      if (!decided) {
        if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
        decided = true;
        if (Math.abs(my) > Math.abs(mx)) { dragging = false; card.style.transition = ""; return; }
        try { card.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      }
      dx = mx;
      card.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`;
      const k = Math.min(1, Math.abs(dx) / 120);
      card.style.setProperty("--hot", (k * 0.9).toFixed(2));
      card.style.setProperty("--hotc", dx > 0 ? "#ffffff" : "#ff4d6d");
      card.style.setProperty("--hx", dx > 0 ? "25%" : "75%");
      hot.style.opacity = k * 0.9;
      card.querySelector(".stamp.yes").style.opacity = dx > 0 ? k : 0;
      card.querySelector(".stamp.no").style.opacity = dx < 0 ? k : 0;
    });
    const end = () => {
      if (!dragging) return; dragging = false; card.style.transition = "";
      if (dx > 100) swipe(1); else if (dx < -100) swipe(-1);
      else { card.style.transform = ""; hot.style.opacity = 0; card.querySelectorAll(".stamp").forEach((s) => (s.style.opacity = 0)); }
    };
    card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
  }
  function swipe(dir) {
    const card = $("#topCard"); if (!card) return;
    const id = card.dataset.id;
    card.querySelector(dir > 0 ? ".stamp.yes" : ".stamp.no").style.opacity = 1;
    card.style.transition = "transform .45s cubic-bezier(.2,.8,.2,1), opacity .45s";
    card.style.transform = `translateX(${dir * 560}px) rotate(${dir * 24}deg)`; card.style.opacity = "0";
    setTimeout(() => (dir > 0 ? openNote(id, { kind: "profile" }, true) : doPass(id)), 280);
  }
  function doPass(id) {
    S.passed.push(id); save(); render();
    toast(`<b>Passed.</b> ${first(person(id))} will never know. There are no rejection notifications.`);
  }

  /* ------------------------------------------------------------ connect with a note */
  let note = null;
  function openNote(id, target, fromSwipe = false, intro = false) {
    const p = person(id);
    const roles = inter(S.me.need, p.bring).length ? inter(S.me.need, p.bring) : p.bring.slice(0, 2);
    note = { id, target, fromSwipe, intro: intro && (p.mutual || []).length > 0, role: roles[0], time: "6 h a week", when: "This weekend" };
    let quoted = "", roleList = roles;
    if (target.kind === "prompt") quoted = `<div class="quote"><span class="q">${esc(p.prompts[target.k].q)}</span>${esc(p.prompts[target.k].a)}</div>`;
    if (target.kind === "project") { const pj = S.projects.find((x) => x.id === target.pid); quoted = `<div class="quote"><span class="q">Project · ${esc(pj.title)}</span>${esc(pj.line)}</div>`; roleList = pj.roles; note.role = inter(pj.roles, S.me.bring)[0] || pj.roles[0]; }
    const suggestion = target.kind === "prompt" ? `Loved this! I'm building a health band for the next hackathon and need someone for ${note.role}. Interested?`
      : target.kind === "project" ? `Hi ${first(p)}! I can help with ${note.role}, about 6 hours a week.`
      : `Hi ${first(p)}! Your ${p.bring[0]} work is exactly what our hackathon team is missing. Want to team up?`;
    openSheet(`<div class="row" style="margin-bottom:6px">${av(p, "lg")}<div class="grow"><h2 class="h2">${target.kind === "project" ? "Apply to" : "Connect with"} ${esc(first(p))}</h2><div class="t2">${esc(p.program)}</div></div></div>
      ${quoted}
      <textarea id="noteText" aria-label="Your note">${esc(suggestion)}</textarea>
      <div class="field"><span class="cap">Role</span><div class="chips">${roleList.map((r) => `<button class="chip ${r === note.role ? "on" : ""}" data-act="n-role" data-v="${r}">${r}</button>`).join("")}</div></div>
      <div class="field"><span class="cap">Time you need</span><div class="chips">${["2 h a week", "6 h a week", "10 h a week"].map((r) => `<button class="chip ${r === note.time ? "on" : ""}" data-act="n-time" data-v="${r}">${r}</button>`).join("")}</div></div>
      <div class="field"><span class="cap">By when</span><div class="chips">${["This weekend", "In 2 weeks", "This semester"].map((r) => `<button class="chip ${r === note.when ? "on" : ""}" data-act="n-when" data-v="${r}">${r}</button>`).join("")}</div></div>
      ${(p.mutual || []).length ? `<div class="toggle"><div><div class="t1">Ask ${esc(p.mutual[0])} to introduce you</div><div class="t2">You both know ${esc(p.mutual[0])}</div></div><button class="switch ${note.intro ? "on" : ""}" data-act="n-intro" aria-label="Toggle introduction"></button></div>` : ""}
      <p class="hint">If ${esc(first(p))} isn't interested, you won't be told. The request quietly expires in 72 hours.</p>
      <div class="btnrow"><button class="pill" data-act="sheet-close">Cancel</button><button class="pill solid" data-act="n-send">Send</button></div>`, () => { if (note && note.fromSwipe) { note = null; render(); } });
  }
  function sendNote() {
    const p = person(note.id), text = ($("#noteText") || {}).value || "", intro = note.intro;
    S.sent.push({ id: p.id, text, role: note.role, at: Date.now(), intro, project: note.target.pid || null });
    note = null; advance(2); closeSheet(true); save();
    if (p.likesBack) { render(); setTimeout(() => newMatch(p.id, text), 450); }
    else { render(); toast(intro ? `<b>Intro requested.</b> ${esc(p.mutual[0])} will introduce you to ${esc(first(p))}.` : `<b>Sent.</b> If ${esc(first(p))} is interested too, you'll match.`); }
  }

  /* ------------------------------------------------------------ it's a match */
  function newMatch(id, firstMsg) {
    if (!S.matches.some((m) => m.with === id)) {
      const chat = [{ sys: true, t: "You matched. You both said yes." }];
      if (firstMsg) chat.push({ me: true, t: firstMsg });
      S.matches.unshift({ with: id, since: "Just now", unread: 0, chat });
    }
    S.sent = S.sent.filter((s) => s.id !== id); advance(2); save();
    const p = person(id);
    setAmbient(WARM[id]);
    overlay.hidden = false;
    overlay.innerHTML = `<p class="sub" style="margin:0">You both said yes</p><div class="matchtitle">It's a match</div>
      <div class="pair"><img src="${S.me.avatar}" alt="You"><img src="${p.avatar}" alt="${esc(p.name)}"></div>
      <p class="lead" style="margin-bottom:24px">Start with roles, not small talk.</p>
      <button class="pill solid block" data-act="open-chat" data-id="${p.id}">Message ${esc(first(p))}</button><div style="height:10px"></div>
      <button class="pill block" data-act="close-overlay">Keep swiping</button>`;
  }
  function closeOverlay() { overlay.hidden = true; overlay.innerHTML = ""; }

  /* ------------------------------------------------------------ projects */
  function projects() {
    return `<section class="screen">${topbar()}<div class="head"><h1 class="h1">Projects</h1><button class="iconbtn" data-act="post" aria-label="Post a project">${svg("plus")}</button></div>
      <p class="sub" style="margin:-8px 0 18px">Founders and team leads post what they're building. Apply to the project, not the person.</p>
      ${S.projects.map((pj) => {
        const by = person(pj.by), fit = inter(pj.roles, S.me.bring), mine = pj.by === "me";
        return `<article class="glass proj"><div class="row" style="justify-content:space-between"><span class="chip">${pj.tag}</span><span class="t2" style="margin:0">${pj.applicants} applied</span></div>
          <div class="ptitle">${esc(pj.title)}</div><p class="line">${esc(pj.line)}</p>
          <div class="row" style="margin-bottom:14px">${av(by, "sm")}<div class="grow"><div class="t1" style="font-size:14.5px">${mine ? "You" : esc(by.name)}</div><div class="t2" style="margin:0">${esc(by.campus)}</div></div>${mine ? "" : `<div class="ratingrow sm" style="margin:0">${stars(S.ratings[by.id], "sm")}</div>`}</div>
          <span class="cap">Open roles</span><div class="chips">${pj.roles.map((r) => `<span class="chip ${fit.includes(r) ? "on" : ""}">${r}</span>`).join("")}</div>
          <div class="kv"><div><b>${pj.hours} h</b><span>per week</span></div><div><b>${pj.commitment}</b><span>commitment</span></div><div><b>${esc(pj.deadline.split(" · ")[1] || pj.deadline)}</b><span>${esc(pj.deadline.split(" · ")[0])}</span></div></div>
          ${mine ? `<p class="hint">Posted by you. People with these skills have been notified.</p>` : S.sent.some((s) => s.project === pj.id) || S.matches.some((m) => m.with === pj.by)
            ? `<button class="pill block" disabled>Applied</button>` : `<button class="pill block" data-act="apply" data-pid="${pj.id}">${fit.length ? `Apply as ${fit[0]}` : "Apply with a note"}</button>`}
        </article>`;
      }).join("")}</section>`;
  }
  function postSheet() {
    openSheet(`<h2 class="h2">Post a project</h2><p class="sub">Say what you're building and who you need. Specific posts get better applicants.</p>
      <div class="field"><span class="cap">Title</span><input class="textin" id="pjTitle" value="Health band" aria-label="Project title"></div>
      <div class="field"><span class="cap">One line</span><textarea id="pjLine" style="min-height:84px">A wrist band that spots poor sleep early and nudges you before exams.</textarea></div>
      <div class="field"><span class="cap">Roles you need</span>${chipList(S.me.need, S.me.need)}</div>
      <div class="btnrow"><button class="pill" data-act="sheet-close">Cancel</button><button class="pill solid" data-act="post-send">Post</button></div>`);
  }

  /* ------------------------------------------------------------ inbox */
  const emptyMsg = (ic, h, t) => `<div class="empty"><div class="glass art">${svg(ic)}</div><h2 class="h2">${h}</h2><p class="sub">${t}</p></div>`;
  function inbox() {
    const t = S.inboxTab;
    const tabs = `<div class="tabs">${[["likes", "Likes you", S.incoming.length], ["matches", "Matches", S.matches.length], ["sent", "Sent", S.sent.length]].map(([k, l, n]) => `<button class="${t === k ? "on" : ""}" data-act="inbox-tab" data-k="${k}">${l}${n ? `<b>${n}</b>` : ""}</button>`).join("")}</div>`;
    let body = "";
    if (t === "likes") body = S.incoming.length ? S.incoming.map((x, i) => {
      const p = person(x.from);
      return `<div class="card"><div class="row">${av(p, "lg")}<div class="grow"><div class="t1">${esc(p.name)}</div><div class="t2">${esc(p.campus)}</div><div class="ratingrow sm">${stars(S.ratings[p.id], "sm")}</div></div><span class="status">${x.ago}</span></div>
        <div class="quote"><span class="q">Liked · ${esc(x.on)}</span>${esc(x.note)}</div>
        <div class="chips"><span class="chip">${esc(x.role)}</span><span class="chip">${esc(x.time)} a week</span>${x.via ? `<span class="chip">via ${esc(x.via)}</span>` : ""}</div>
        <div class="btnrow"><button class="pill" data-act="decline" data-i="${i}">Not now</button><button class="pill solid" data-act="accept" data-i="${i}">Match</button></div></div>`;
    }).join("") + `<p class="hint">“Not now” is private. They're never notified.</p>` : emptyMsg("heart", "No new likes", "When someone likes your profile or project, it shows up here with their note.");
    if (t === "matches") body = S.matches.length ? S.matches.map((m) => {
      const p = person(m.with), last = m.chat.filter((c) => !c.sys).at(-1), team = S.teams.find((tm) => tm.with === m.with);
      return pillrow(`<img src="${p.avatar}" alt="">`, esc(p.name), last ? esc(last.t) : "Say hi", `data-act="open-chat" data-id="${p.id}"`, false).replace("</button>", `${team ? '<span class="status">Team</span>' : m.unread ? `<span class="status">${m.unread} new</span>` : ""}</button>`);
    }).join("") : emptyMsg("chat", "No matches yet", "Connect with someone in Discover. If they connect back, you'll match.");
    if (t === "sent") body = S.sent.length ? S.sent.map((s) => {
      const p = person(s.id), left = Math.max(1, 72 - Math.round((Date.now() - s.at) / 3.6e6));
      return pillrow(`<img src="${p.avatar}" alt="">`, esc(p.name), `${s.intro ? `Intro via ${esc(p.mutual[0])} · ` : ""}${esc(s.role)} · waiting, ${left} h left`);
    }).join("") + `<p class="hint">Requests expire quietly after 72 hours. Nobody sees a rejection.</p>` : emptyMsg("send", "Nothing pending", "Requests you send appear here until they're answered or expire.");
    return `<section class="screen">${topbar()}<h1 class="h1" style="margin-bottom:16px">Inbox</h1>${tabs}${body}</section>`;
  }

  /* ------------------------------------------------------------ chat */
  const msgHtml = (c) => `<div class="msg ${c.sys ? "sys" : c.me ? "me" : "them"}">${esc(c.t)}</div>`;
  function chatView(id) {
    const p = person(id), m = S.matches.find((x) => x.with === id); m.unread = 0;
    const team = S.teams.find((t) => t.with === id);
    const bar = team ? `<div class="glass pactbar"><div class="grow"><div class="t1" style="font-size:15px">Team pact signed</div><div class="t2">${esc(team.name)}</div></div><button class="pill solid sm" data-act="open-team" data-id="${team.id}">Open team</button></div>`
      : `<div class="glass pactbar"><div class="grow"><div class="t1" style="font-size:15px">No team pact yet</div><div class="t2">Agree roles and hours in one step</div></div><button class="pill solid sm" data-act="open-pact" data-id="${id}">Propose</button></div>`;
    return `<section class="chat"><div class="chat-head"><button class="iconbtn" data-act="back-inbox" aria-label="Back">${svg("back")}</button>${av(p)}<div class="grow"><div class="t1">${esc(p.name)}</div><div class="ratingrow sm">${stars(S.ratings[p.id], "sm")}</div></div></div>
      ${bar}<div class="msgs" id="msgs">${m.chat.map(msgHtml).join("")}</div>
      <div class="composer"><div class="icebreak">${D.icebreakers.map((t) => `<button class="chip" data-act="ice" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      <form class="inputrow" data-act-form="chat" data-id="${id}"><input id="chatIn" autocomplete="off" placeholder="Message ${esc(first(p))}" aria-label="Message"><button class="send" aria-label="Send">${svg("send")}</button></form></div></section>`;
  }
  function sendChat(id, text) {
    if (!text.trim()) return;
    const m = S.matches.find((x) => x.with === id);
    m.chat.push({ me: true, t: text.trim() }); save();
    const box = $("#msgs");
    box.insertAdjacentHTML("beforeend", msgHtml({ me: true, t: text.trim() }) + '<div class="typing" id="typing"><i></i><i></i><i></i></div>');
    box.scrollTop = box.scrollHeight;
    const pool = REPLIES[id] || REPLIES.default, k = S.replyIdx[id] || 0;
    setTimeout(() => {
      const r = pool[Math.min(k, pool.length - 1)]; S.replyIdx[id] = k + 1;
      m.chat.push({ me: false, t: r }); save();
      const ty = $("#typing"); if (ty) ty.remove();
      const b = $("#msgs"); if (b) { b.insertAdjacentHTML("beforeend", msgHtml({ t: r })); b.scrollTop = b.scrollHeight; }
    }, 1300);
  }

  /* ------------------------------------------------------------ team pact */
  let pact = null;
  function pactView(id) {
    const p = person(id);
    if (!pact || pact.with !== id) pact = { with: id, name: "Health band", goal: "Demo at the hackathon", myRole: S.me.bring[0], theirRole: inter(S.me.need, p.bring)[0] || p.bring[0], myH: S.me.hours, theirH: p.hours, check: "Weekly", reply: "24 h", exit: "48 h notice" };
    const seg = (key, opts) => `<div class="seg">${opts.map((o) => `<button class="${pact[key] === o ? "on" : ""}" data-act="pact-set" data-k="${key}" data-v="${o}">${o}</button>`).join("")}</div>`;
    const step = (key) => `<div class="stepper"><button data-act="pact-step" data-k="${key}" data-d="-1" aria-label="Less">−</button><b>${pact[key]} h</b><button data-act="pact-step" data-k="${key}" data-d="1" aria-label="More">+</button></div>`;
    const roles = (who, list, key) => `<div class="card" style="padding:14px 16px"><div class="row">${av(who, "sm")}<div class="grow"><div class="t1" style="font-size:15px">${who.id === S.me.id ? "You" : esc(first(who))}</div><div class="chips" style="margin-top:8px">${list.map((r) => `<button class="chip ${pact[key] === r ? "on" : ""}" data-act="pact-set" data-k="${key}" data-v="${r}">${r}</button>`).join("")}</div></div></div></div>`;
    return `<section class="screen"><button class="back" data-act="open-chat" data-id="${id}">‹ Chat</button>
      <h1 class="h1">Team pact</h1><p class="sub">One screen, agreed by both of you. Only 24% of student teams agree roles. Yours will.</p>
      <div class="field"><span class="cap">Project</span><input class="textin" value="${esc(pact.name)}" data-act-input="pact-name" aria-label="Project name"></div>
      <div class="field"><span class="cap">Goal</span>${seg("goal", ["Demo at the hackathon", "MVP in 4 weeks"])}</div>
      <div class="field"><span class="cap">Who owns what</span>${roles(S.me, S.me.bring, "myRole")}${roles(p, p.bring, "theirRole")}</div>
      <div class="field"><span class="cap">Hours per week</span><div class="row" style="justify-content:space-between"><span>You</span>${step("myH")}</div><div class="row" style="justify-content:space-between;margin-top:8px"><span>${esc(first(p))}</span>${step("theirH")}</div></div>
      <div class="field"><span class="cap">Check-ins</span>${seg("check", ["Weekly", "Twice a week"])}</div>
      <div class="field"><span class="cap">Reply within</span>${seg("reply", ["Same day", "24 h", "48 h"])}</div>
      <div class="field"><span class="cap">If someone can't continue</span>${seg("exit", ["48 h notice", "1 week notice"])}<p class="hint">They tell the team in time, and Skill-Swap suggests someone for the role.</p></div>
      <div class="footer-cta"><button class="pill solid block" data-act="pact-send">Send pact to ${esc(first(p))}</button></div></section>`;
  }
  function sendPact() {
    const p = person(pact.with);
    const team = { id: "t" + Date.now(), with: p.id, ...pact, weeks: ["g", "", "", ""], week: 2, done: false };
    pact = null;
    toast(`<b>Pact sent.</b> Waiting for ${esc(first(p))}…`, 1500);
    setTimeout(() => {
      S.teams.unshift(team);
      const m = S.matches.find((x) => x.with === p.id);
      if (m) m.chat.push({ sys: true, t: `${first(p)} signed the team pact · ${team.name}` });
      advance(4); save(); go("teams", { type: "team", id: team.id });
      toast(`<b>${esc(first(p))} signed.</b> Your team space is ready.`);
    }, 1500);
  }

  /* ------------------------------------------------------------ teams */
  function teamHead(t, p) {
    return `<div class="glass teamhead"><div class="row" style="justify-content:space-between"><span class="chip">${t.done ? "Completed" : `Week ${Math.min(t.week, 4)} of 4`}</span><div class="avs">${av(S.me)}${av(p)}</div></div>
      <div class="ptitle">${esc(t.name)}</div><div class="t2">${esc(t.goal)} · with ${esc(first(p))}</div></div>`;
  }
  function teams() {
    if (!S.teams.length) {
      const w = S.matches[0] ? S.matches[0].with : "arjun";
      return `<section class="screen">${topbar()}<h1 class="h1">Teams</h1>${emptyMsg("pact", "No teams yet", "Match with someone, then agree a team pact in the chat. Your team space appears here.")}
        <div style="text-align:center"><button class="pill solid" data-act="open-chat" data-id="${w}">Try it with ${esc(first(person(w)))}</button></div></section>`;
    }
    return `<section class="screen">${topbar()}<h1 class="h1" style="margin-bottom:16px">Teams</h1>${S.teams.map((t) => `<button style="display:block;width:100%;text-align:left" data-act="open-team" data-id="${t.id}">${teamHead(t, person(t.with))}</button>`).join("")}</section>`;
  }
  function teamView(id) {
    const t = S.teams.find((x) => x.id === id), p = person(t.with), r = S.ratings[p.id];
    return `<section class="screen"><button class="back" data-act="tab" data-tab="teams">‹ Teams</button>${teamHead(t, p)}
      <span class="cap">The pact</span>
      <div class="terms"><div class="term"><span>You own</span><b>${esc(t.myRole)}</b></div><div class="term"><span>${esc(first(p))} owns</span><b>${esc(t.theirRole)}</b></div>
        <div class="term"><span>Hours a week</span><b>You ${t.myH} · ${esc(first(p))} ${t.theirH}</b></div><div class="term"><span>Check-ins</span><b>${t.check}</b></div>
        <div class="term"><span>Reply within</span><b>${t.reply}</b></div><div class="term"><span>Exit rule</span><b>${t.exit}</b></div></div>
      ${t.done ? `<div class="card" style="margin-top:14px"><div class="t1">Project complete</div><p class="sub">Ratings are revealed. ${esc(first(p))} is now ${r ? `★ ${r.avg.toFixed(1)} from ${r.n} teammates` : "rated"}.</p></div>` : `
      <div class="field"><span class="cap">This week's check-in</span><div class="checkin">${[["g", "On track", "#7af0c1"], ["y", "Need help", "#ffcf7a"], ["r", "Blocked", "#ff6b6b"]].map(([k, l, c]) => `<button data-act="checkin" data-id="${t.id}" data-k="${k}"><span class="e" style="background:${c}"></span>${l}</button>`).join("")}</div>
      <div class="weeks">${t.weeks.map((w, i) => `<i class="${w}">W${i + 1}</i>`).join("")}</div><p class="hint">One tap a week. If anyone is blocked, the team sees it now, not at the deadline.</p></div>
      <button class="pill solid block" data-act="finish" data-id="${t.id}">Finish project and rate each other</button>`}</section>`;
  }
  let rate = null;
  function rateSheet(id) {
    const t = S.teams.find((x) => x.id === id), p = person(t.with);
    rate = { id, rel: 0, com: 0, skill: 0, again: null };
    const row = (k, l) => `<div class="raterow"><span>${l}</span><div class="starin">${[1, 2, 3, 4, 5].map((n) => `<button data-act="star" data-k="${k}" data-n="${n}" aria-label="${l}: ${n} stars">★</button>`).join("")}</div></div>`;
    openSheet(`<div class="row">${av(p, "lg")}<div class="grow"><h2 class="h2">Rate ${esc(first(p))}</h2><div class="t2">${esc(t.name)} · teammates only</div></div></div>
      <div class="field">${row("rel", "Reliability")}${row("com", "Communication")}${row("skill", "Skill")}</div>
      <div class="field"><span class="cap">Would you team with ${esc(first(p))} again?</span><div class="seg"><button data-act="again" data-v="1">Yes</button><button data-act="again" data-v="0">No</button></div></div>
      <div class="field"><span class="cap">Shout-outs (optional)</span><div class="chips">${["Delivers on time", "Communicates early", "Helps others", "Great ideas"].map((x) => `<button class="chip" data-act="rtag">${x}</button>`).join("")}</div></div>
      <p class="hint">Double-blind: ${esc(first(p))} rates you at the same time, and neither of you sees the other's rating until both are in. Only teammates from a finished pact can rate, so ratings can't be faked.</p>
      <button class="pill solid block" data-act="rate-send" id="rateSend" disabled>Submit rating</button>`);
  }
  function submitRating() {
    const t = S.teams.find((x) => x.id === rate.id), p = person(t.with);
    const mine = (rate.rel + rate.com + rate.skill) / 3;
    const r = S.ratings[p.id] || { avg: 0, n: 0, rel: 0, com: 0, skill: 0 };
    const mix = (a, b) => +((a * r.n + b) / (r.n + 1)).toFixed(1);
    S.ratings[p.id] = { avg: mix(r.avg, mine), n: r.n + 1, rel: mix(r.rel, rate.rel), com: mix(r.com, rate.com), skill: mix(r.skill, rate.skill) };
    const mr = S.myRating, mm = (a, b) => +((a * mr.n + b) / (mr.n + 1)).toFixed(1);
    S.myRating = { avg: mm(mr.avg, 4.8), n: mr.n + 1, rel: mm(mr.rel, 5), com: mm(mr.com, 4.6), skill: mm(mr.skill, 4.8) };
    S.me.passport.pacts = [S.me.passport.pacts[0] + 1, S.me.passport.pacts[1] + 1];
    t.done = true; t.weeks = t.weeks.map((w) => w || "g");
    rate = null; advance(5); save(); closeSheet(true); render();
    toast(`<b>Ratings revealed.</b> ${esc(first(p))} rated you ★ 4.8. Your profile now shows ${S.myRating.n} ratings.`, 4200);
  }

  /* ------------------------------------------------------------ you */
  function me() {
    const m = S.me, r = S.myRating;
    return `<section class="screen">${topbar()}<div class="head"><h1 class="h1">You</h1><button class="iconbtn" data-act="about" aria-label="About this prototype">${svg("info")}</button></div>
      <div class="hero" style="margin:0 0 14px"><img class="ava" src="${m.avatar}" alt="Your portrait"><div class="top"><span class="chip soft">${m.mode}</span><span class="chip soft">${m.commitment}</span></div>
        <div class="bottom"><div class="name">${m.name} <small>${m.age}</small></div><div class="meta">${m.program} · ${m.campus}</div><div class="ratingrow">${stars(r)}</div></div></div>
      ${passport(m, r)}
      <div class="field"><span class="cap">I bring</span>${chipList(m.bring)}</div>
      <div class="field"><span class="cap">I'm looking for</span>${chipList(m.need, m.need)}</div>
      ${m.prompts.map((pr) => `<div class="prompt" style="margin:10px 0"><div class="q">${esc(pr.q)}</div><div class="a">${esc(pr.a)}</div></div>`).join("")}
      <div class="field"><span class="cap">Free days · ${m.hours} h a week</span><div class="matrix">${DAYS.map((d, i) => `<div><i class="${m.days[i] ? "both" : ""}"></i>${d}</div>`).join("")}</div></div>
      <div class="btnrow"><button class="pill" data-act="edit">Edit mode and skills</button><button class="pill" data-act="reset">Reset demo</button></div></section>`;
  }
  function aboutSheet() {
    openSheet(`<p class="cap">CS7.301 Design Thinking · Team 07 Re:Think</p><h2 class="h2" style="font-size:28px">Why Skill-Swap works this way</h2>
      <p class="sub" style="margin-bottom:16px">Built from a 107-paper literature review, a survey of 50 students and 21 interviews at IIIT-H, the University of Hyderabad, CIE and Product Labs.</p>
      ${($(".feats") || { outerHTML: "" }).outerHTML}<p class="hint">Prototype with synthetic data.</p><br><button class="pill block" data-act="sheet-close">Got it</button>`);
  }

  /* ------------------------------------------------------------ sheet helpers */
  let onSheetClose = null;
  function openSheet(html, onClose) {
    onSheetClose = onClose || null;
    if (!$(".scrim", device)) { const sc = document.createElement("div"); sc.className = "scrim"; sc.dataset.act = "sheet-close"; device.appendChild(sc); }
    sheet.hidden = false; sheet.innerHTML = `<div class="grab"></div>${html}`;
    requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add("open")));
  }
  function closeSheet(silent) {
    const sc = $(".scrim", device); if (sc) sc.remove();
    sheet.classList.remove("open");
    setTimeout(() => { if (!sheet.classList.contains("open")) { sheet.hidden = true; sheet.innerHTML = ""; } }, 400);
    const f = onSheetClose; onSheetClose = null;
    if (!silent && f) f();
  }

  /* ------------------------------------------------------------ events */
  device.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const a = el.dataset.act, id = el.dataset.id, me = S.me;
    switch (a) {
      case "onb-next": S.onb++; save(); render(); break;
      case "pick-mode": me.mode = id; save(); render(); break;
      case "tog-skill": { const l = me[el.dataset.list], s = el.dataset.s, i = l.indexOf(s); i >= 0 ? l.splice(i, 1) : l.push(s); el.classList.toggle("on"); save(); break; }
      case "tog-day": me.days[+el.dataset.i] = me.days[+el.dataset.i] ? 0 : 1; el.classList.toggle("on"); save(); break;
      case "commit": me.commitment = el.dataset.c; el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === el)); save(); break;
      case "onb-done": S.onboarded = true; advance(1); go("discover"); toast("<b>Welcome, Aarav.</b> Swipe right to connect, left to pass."); break;
      case "tab": closeOverlay(); go(el.dataset.tab); break;
      case "pass": swipe(-1); break;
      case "like": swipe(1); break;
      case "like-prompt": openNote(id, { kind: "prompt", k: +el.dataset.k }); break;
      case "intro": openNote(id, { kind: "profile" }, false, true); break;
      case "n-role": case "n-time": case "n-when": note[a.slice(2)] = el.dataset.v; el.parentElement.querySelectorAll(".chip").forEach((b) => b.classList.toggle("on", b === el)); break;
      case "n-intro": note.intro = !note.intro; el.classList.toggle("on", note.intro); break;
      case "n-send": sendNote(); break;
      case "sheet-close": closeSheet(); break;
      case "redeck": S.passed = []; save(); render(); break;
      case "close-overlay": closeOverlay(); render(); break;
      case "open-chat": closeOverlay(); S.inboxTab = "matches"; go("inbox", { type: "chat", id }); break;
      case "back-inbox": go("inbox"); break;
      case "inbox-tab": S.inboxTab = el.dataset.k; save(); render(); break;
      case "accept": { const x = S.incoming.splice(+el.dataset.i, 1)[0]; save(); newMatch(x.from, null); const m = S.matches.find((mm) => mm.with === x.from); m.chat.splice(1, 0, { me: false, t: x.note }); save(); render(); break; }
      case "decline": { const x = S.incoming.splice(+el.dataset.i, 1)[0]; save(); render(); toast(`<b>Declined privately.</b> ${esc(first(person(x.from)))} won't be notified.`); break; }
      case "ice": { const inp = $("#chatIn"); inp.value = el.dataset.t; inp.focus(); break; }
      case "apply": { const pj = S.projects.find((x) => x.id === el.dataset.pid); openNote(pj.by, { kind: "project", pid: pj.id }); break; }
      case "post": postSheet(); break;
      case "post-send":
        S.projects.unshift({ id: "p" + Date.now(), by: "me", title: $("#pjTitle").value || "My project", tag: S.me.mode, line: $("#pjLine").value, roles: S.me.need.slice(0, 3), hours: S.me.hours, deadline: "Hackathon · this weekend", commitment: S.me.commitment, applicants: 0 });
        save(); closeSheet(true); render(); toast("<b>Posted.</b> Students with these skills have been notified."); break;
      case "open-pact": go("inbox", { type: "pact", id }); break;
      case "pact-set": pact[el.dataset.k] = el.dataset.v; app.innerHTML = pactView(pact.with); break;
      case "pact-step": pact[el.dataset.k] = Math.max(1, Math.min(30, pact[el.dataset.k] + +el.dataset.d)); app.innerHTML = pactView(pact.with); break;
      case "pact-send": sendPact(); break;
      case "open-team": go("teams", { type: "team", id }); break;
      case "checkin": { const t = S.teams.find((x) => x.id === id); t.weeks[Math.min(t.week, 4) - 1] = el.dataset.k; if (t.week < 4) t.week++; save(); render(); toast(el.dataset.k === "g" ? "Checked in: <b>on track</b>." : "Your teammate can see this now, <b>not at the deadline</b>."); break; }
      case "finish": rateSheet(id); break;
      case "star": { rate[el.dataset.k] = +el.dataset.n; el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.n <= +el.dataset.n)); $("#rateSend").disabled = !(rate.rel && rate.com && rate.skill && rate.again !== null); break; }
      case "again": rate.again = +el.dataset.v; el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === el)); $("#rateSend").disabled = !(rate.rel && rate.com && rate.skill); break;
      case "rtag": el.classList.toggle("on"); break;
      case "rate-send": submitRating(); break;
      case "about": aboutSheet(); break;
      case "edit": S.onboarded = false; S.onb = 1; save(); render(); break;
      case "reset": try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ } S = fresh(); closeOverlay(); render(); toast("Demo reset."); break;
    }
  });
  device.addEventListener("input", (e) => {
    if (e.target.dataset.act === "hours") { S.me.hours = +e.target.value; $("#hrsVal").textContent = S.me.hours + " h"; save(); }
    if (e.target.dataset.actInput === "pact-name" && pact) pact.name = e.target.value;
  });
  device.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-act-form]"); if (!f) return; e.preventDefault();
    const inp = $("#chatIn"); sendChat(f.dataset.id, inp.value); inp.value = "";
  });
  tabbar.addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { closeOverlay(); go(b.dataset.tab); } });
  // keyboard swiping on laptops
  document.addEventListener("keydown", (e) => {
    if (!S.onboarded || S.tab !== "discover" || S.view || !sheet.hidden || !overlay.hidden || /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") swipe(1);
    if (e.key === "ArrowLeft") swipe(-1);
  });

  // scale the phone frame to fit the window on laptops
  // scale the story panel + phone together so the whole layout always fits the window
  const unit = $("#unit");
  function fit() {
    if (window.innerWidth <= 860) { unit.style.removeProperty("--s"); return; }
    const w = unit.offsetWidth, h = unit.offsetHeight;
    const s = Math.min(1, (window.innerHeight - 32) / h, (window.innerWidth - 48) / w);
    unit.style.setProperty("--s", s.toFixed(3));
  }
  window.addEventListener("resize", fit); fit();
  const tick = () => { const d = new Date(); $("#clock").textContent = `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")}`; };
  tick(); setInterval(tick, 30000);
  render();
})();
