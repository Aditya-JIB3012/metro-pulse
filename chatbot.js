(function () {
  "use strict";

  const COMMANDS = [
    { cmd: "/route", usage: "/route <from> to <to>", desc: "Plan a metro route with interchanges" },
    { cmd: "/next", usage: "/next <station>", desc: "Next 60-min departures at a station" },
    { cmd: "/nearest", usage: "/nearest", desc: "Find closest stations to your location" },
    { cmd: "/firstlast", usage: "/firstlast <station>", desc: "First & last train timings" },
    { cmd: "/follow", usage: "/follow <line>", desc: "Follow an active train on a line" },
    { cmd: "/status", usage: "/status", desc: "Active trains & current sim status" },
    { cmd: "/city", usage: "/city <name>", desc: "Switch metro city (e.g. Delhi, Mumbai)" },
    { cmd: "/focus", usage: "/focus <station|line|depot>", desc: "Zoom map to a station, line, or depot" },
    { cmd: "/filter", usage: "/filter <line|all>", desc: "Filter visible metro lines" },
    { cmd: "/layer", usage: "/layer <name> <on|off>", desc: "Toggle trains, lines, stations, labels, depots" },
    { cmd: "/time", usage: "/time <HH:MM|live>", desc: "Jump to a time of day or live IST" },
    { cmd: "/speed", usage: "/speed <1x|10x|60x>", desc: "Change simulation speed" },
    { cmd: "/day", usage: "/day <weekday|sat|sun>", desc: "Switch GTFS service day" },
    { cmd: "/theme", usage: "/theme <dark|light>", desc: "Toggle dark or light map theme" },
    { cmd: "/lang", usage: "/lang <en|regional>", desc: "Switch English / Regional language" },
    { cmd: "/about", usage: "/about", desc: "About GTFS simulation & data sources" },
    { cmd: "/help", usage: "/help", desc: "Show all commands & examples" },
  ];

  const QUICK_PROMPTS = [
    { label: "Route planner", text: "/route " },
    { label: "Status", text: "/status" },
    { label: "Nearest station", text: "/nearest" },
    { label: "Dark mode", text: "/theme dark" },
    { label: "Help", text: "/help" },
  ];

  const STORAGE_AI_KEY = "metropulse_ai_key";
  const STORAGE_AI_PROVIDER = "metropulse_ai_provider";

  function app() {
    return window.MetroPulseApp;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getReadableColor(hex, isDark) {
    if (!hex || !hex.startsWith("#")) return "var(--accent)";
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return hex;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (!isDark && lum > 0.65) {
      r = Math.round(r * 0.62);
      g = Math.round(g * 0.58);
      b = Math.round(b * 0.2);
      return `rgb(${r}, ${g}, ${b})`;
    }
    if (isDark && lum < 0.28) {
      r = Math.min(255, Math.round(r + (255 - r) * 0.45));
      g = Math.min(255, Math.round(g + (255 - g) * 0.45));
      b = Math.min(255, Math.round(b + (255 - b) * 0.45));
      return `rgb(${r}, ${g}, ${b})`;
    }
    return hex;
  }

  function renderStationLink(st, preferRouteId = null) {
    const { metroData, isDark } = app().getState();
    const { getStationName } = app().helpers;
    const lineIds = preferRouteId ? [preferRouteId] : st.lines || [];
    const primaryRoute = metroData?.routes?.[lineIds[0]];
    const textColor = primaryRoute ? getReadableColor(primaryRoute.color, isDark) : "var(--accent)";
    const dots = (st.lines || [])
      .map((lid) => {
        const c = metroData?.routes?.[lid]?.color || "#888";
        return `<span class="line-dot bot-st-dot" style="background:${c}"></span>`;
      })
      .join("");
    return `<button class="bot-link-btn" data-station="${escapeHtml(st.id)}" style="color:${textColor}">${dots}<span>${escapeHtml(
      getStationName(st)
    )}</span></button>`;
  }

  function normalizeText(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/\b(metro|station|stn|line|depot)\b/g, " ")
      .replace(/[^a-z0-9\u0900-\u0fff\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const STATION_ALIASES = {
    "e city": "electronic city",
    ecity: "electronic city",
    "silk board": "central silk board",
    "city railway": "krantivira sangolli rayanna",
    "ksr railway": "krantivira sangolli rayanna",
    majestic: "nadaprabhu kempegowda",
    cp: "rajiv chowk",
    "connaught place": "rajiv chowk",
    vt: "chhatrapati shivaji",
    csmt: "chhatrapati shivaji",
  };

  function fuzzyScore(query, candidate) {
    const q = normalizeText(query);
    const c = normalizeText(candidate);
    if (!q || !c) return 0;
    if (c === q) return 100;
    if (c.startsWith(q)) return 90 - Math.min(20, c.length - q.length) * 0.2;
    if (c.includes(q)) return 75 - Math.min(20, c.length - q.length) * 0.2;

    const qTokens = q.split(" ").filter(Boolean);
    const cTokens = c.split(" ").filter(Boolean);
    if (!qTokens.length || !cTokens.length) return 0;

    // Ordered acronym + token sequence match (e.g. "mg road" -> "mahatma gandhi road")
    let qi = 0;
    let ci = 0;
    while (qi < qTokens.length && ci < cTokens.length) {
      const qt = qTokens[qi];
      // Try matching qt as initials of consecutive candidate tokens (len >= 2)
      if (qt.length >= 2 && ci + qt.length <= cTokens.length) {
        let init = "";
        for (let k = 0; k < qt.length; k++) init += cTokens[ci + k][0];
        if (init === qt) {
          qi += 1;
          ci += qt.length;
          continue;
        }
      }
      // Try matching qt against single candidate token
      if (cTokens[ci].startsWith(qt) || cTokens[ci].includes(qt)) {
        qi += 1;
        ci += 1;
        continue;
      }
      ci += 1;
    }
    if (qi === qTokens.length) {
      return qTokens.length >= 2 ? 92 : 88;
    }

    // Fallback unordered token overlap
    let matched = 0;
    for (const qt of qTokens) {
      if (cTokens.some((ct) => ct.startsWith(qt) || ct.includes(qt))) {
        matched += 1;
      }
    }
    return (matched / qTokens.length) * 60;
  }

  function editDistance(a, b) {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const tmp = dp[j];
        dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
        prev = tmp;
      }
    }
    return dp[n];
  }

  function typoScore(query, candidate) {
    const q = normalizeText(query);
    const c = normalizeText(candidate);
    if (!q || !c) return 0;
    const base = fuzzyScore(q, c);
    if (base >= 55) return base;

    const maxLen = Math.max(q.length, c.length);
    const fullSim = maxLen > 0 ? 1 - editDistance(q, c) / maxLen : 0;

    const qTokens = q.split(" ").filter(Boolean);
    const cTokens = c.split(" ").filter(Boolean);
    let tokenSimSum = 0;
    for (const qt of qTokens) {
      let bestTok = 0;
      for (const ct of cTokens) {
        const ml = Math.max(qt.length, ct.length);
        const sim = ml > 0 ? 1 - editDistance(qt, ct) / ml : 0;
        if (sim > bestTok) bestTok = sim;
      }
      tokenSimSum += bestTok;
    }
    const avgTokSim = qTokens.length ? tokenSimSum / qTokens.length : 0;
    return Math.max(base, fullSim * 85, avgTokSim * 80);
  }

  function findStationSuggestions(query, limit = 3) {
    const { metroData } = app().getState();
    if (!metroData || !query) return [];
    const qNorm = normalizeText(query);
    const resolvedQuery = STATION_ALIASES[qNorm] || query;
    const scored = [];
    for (const st of Object.values(metroData.stations)) {
      const s1 = typoScore(resolvedQuery, st.name);
      const s2 = st.name_local ? typoScore(resolvedQuery, st.name_local) : 0;
      const score = Math.max(s1, s2);
      if (score >= 42) scored.push({ st, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((x) => x.st);
  }

  function findStation(query) {
    const { metroData } = app().getState();
    if (!metroData || !query) return null;
    const qNorm = normalizeText(query);
    const resolvedQuery = STATION_ALIASES[qNorm] || query;

    let best = null;
    let bestScore = 0;
    for (const st of Object.values(metroData.stations)) {
      const s1 = fuzzyScore(resolvedQuery, st.name);
      const s2 = st.name_local ? fuzzyScore(resolvedQuery, st.name_local) : 0;
      const s3 = st.id && st.id.toLowerCase() === qNorm ? 95 : 0;
      const score = Math.max(s1, s2, s3);
      if (score > bestScore) {
        bestScore = score;
        best = st;
      }
    }
    return bestScore >= 35 ? best : null;
  }

  function findRoute(query) {
    const { metroData } = app().getState();
    if (!metroData || !query) return null;
    const q = normalizeText(query);
    let best = null;
    let bestScore = 0;
    for (const r of Object.values(metroData.routes)) {
      const score = Math.max(
        fuzzyScore(q, r.short_name),
        fuzzyScore(q, r.long_name || ""),
        fuzzyScore(q, r.id)
      );
      if (score > bestScore) {
        bestScore = score;
        best = r;
      }
    }
    return bestScore >= 40 ? best : null;
  }

  function findDepot(query) {
    const { metroData } = app().getState();
    if (!metroData?.depots || !query) return null;
    let best = null;
    let bestScore = 0;
    for (const d of Object.values(metroData.depots)) {
      const s1 = fuzzyScore(query, d.name);
      const s2 = d.name_local ? fuzzyScore(query, d.name_local) : 0;
      const score = Math.max(s1, s2);
      if (score > bestScore) {
        bestScore = score;
        best = d;
      }
    }
    return bestScore >= 40 ? best : null;
  }

  function findCity(query) {
    const { cities } = app().getState();
    const q = normalizeText(query);
    if (!q) return null;
    const aliases = {
      bangalore: "bengaluru",
      blr: "bengaluru",
      namma: "bengaluru",
      dmrc: "delhi",
      ndls: "delhi",
      bom: "mumbai",
      maa: "chennai",
      hyd: "hyderabad",
      ccu: "kolkata",
      cok: "kochi",
      jai: "jaipur",
    };
    if (aliases[q] && cities[aliases[q]]) return cities[aliases[q]];
    let best = null;
    let bestScore = 0;
    for (const c of Object.values(cities)) {
      const score = Math.max(fuzzyScore(q, c.name), fuzzyScore(q, c.subtitle || ""), fuzzyScore(q, c.id));
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return bestScore >= 45 ? best : null;
  }

  // Build transit graph from GTFS trips & run Dijkstra with transfer penalty
  function planMetroRoute(fromId, toId) {
    const { metroData } = app().getState();
    if (!metroData || fromId === toId) return null;

    // Adjacency: key = `${stationId}|${routeId}` -> neighbors
    const edges = new Map();
    const stationRoutes = new Map();

    function addEdge(u, v, cost, meta) {
      if (!edges.has(u)) edges.set(u, []);
      edges.get(u).push({ to: v, cost, meta });
    }

    const seenHop = new Map();
    for (const trip of metroData.trips) {
      const rId = trip.r;
      for (let i = 0; i < trip.st.length; i++) {
        const sid = trip.st[i][0];
        if (!stationRoutes.has(sid)) stationRoutes.set(sid, new Set());
        stationRoutes.get(sid).add(rId);

        if (i + 1 < trip.st.length) {
          const nextSid = trip.st[i + 1][0];
          const dtSec = Math.max(60, (trip.st[i + 1][1] || trip.st[i][2] + 120) - trip.st[i][2]);
          const hopKey = `${sid}->${nextSid}|${rId}`;
          const prevMin = seenHop.get(hopKey);
          const minCost = dtSec / 60;
          if (prevMin === undefined || minCost < prevMin) {
            seenHop.set(hopKey, minCost);
          }
        }
      }
    }

    for (const [hopKey, mins] of seenHop.entries()) {
      const [pair, rId] = hopKey.split("|");
      const [a, b] = pair.split("->");
      addEdge(`${a}|${rId}`, `${b}|${rId}`, mins, { type: "ride", routeId: rId, mins });
    }

    // Transfer edges at interchange stations (5 min transfer penalty to prefer fewer transfers)
    const TRANSFER_PENALTY = 5;
    for (const [sid, rSet] of stationRoutes.entries()) {
      const rArr = Array.from(rSet);
      if (rArr.length < 2) continue;
      for (let i = 0; i < rArr.length; i++) {
        for (let j = 0; j < rArr.length; j++) {
          if (i === j) continue;
          addEdge(`${sid}|${rArr[i]}`, `${sid}|${rArr[j]}`, TRANSFER_PENALTY, {
            type: "transfer",
            stationId: sid,
            fromRoute: rArr[i],
            toRoute: rArr[j],
          });
        }
      }
    }

    const dist = new Map();
    const prev = new Map();
    const queue = [];

    const startRoutes = Array.from(stationRoutes.get(fromId) || []);
    if (!startRoutes.length) return null;

    for (const rId of startRoutes) {
      const node = `${fromId}|${rId}`;
      dist.set(node, 0);
      queue.push({ node, cost: 0 });
    }

    let bestEndNode = null;
    let bestEndCost = Infinity;

    while (queue.length > 0) {
      queue.sort((a, b) => a.cost - b.cost);
      const { node, cost } = queue.shift();
      if (cost > (dist.get(node) ?? Infinity)) continue;

      const [sid] = node.split("|");
      if (sid === toId) {
        bestEndNode = node;
        bestEndCost = cost;
        break;
      }

      for (const edge of edges.get(node) || []) {
        const nextCost = cost + edge.cost;
        if (nextCost < (dist.get(edge.to) ?? Infinity)) {
          dist.set(edge.to, nextCost);
          prev.set(edge.to, { from: node, meta: edge.meta });
          queue.push({ node: edge.to, cost: nextCost });
        }
      }
    }

    if (!bestEndNode) return null;

    const steps = [];
    let cur = bestEndNode;
    while (prev.has(cur)) {
      const p = prev.get(cur);
      steps.push({ to: cur, from: p.from, meta: p.meta });
      cur = p.from;
    }
    steps.reverse();

    // Group into line segments
    const segments = [];
    let currentSeg = null;
    let totalRideMin = 0;
    let transfers = 0;

    for (const step of steps) {
      if (step.meta.type === "ride") {
        const [fromSid] = step.from.split("|");
        const [toSid] = step.to.split("|");
        totalRideMin += step.meta.mins;
        if (!currentSeg || currentSeg.routeId !== step.meta.routeId) {
          if (currentSeg) segments.push(currentSeg);
          currentSeg = {
            routeId: step.meta.routeId,
            stations: [fromSid, toSid],
            minutes: step.meta.mins,
          };
        } else {
          currentSeg.stations.push(toSid);
          currentSeg.minutes += step.meta.mins;
        }
      } else if (step.meta.type === "transfer") {
        transfers += 1;
      }
    }
    if (currentSeg) segments.push(currentSeg);

    const totalStops = segments.reduce((acc, s) => acc + s.stations.length - 1, 0);
    const estMinutes = Math.round(totalRideMin + transfers * 4);
    return { segments, totalStops, transfers, estMinutes };
  }

  function parseTimeString(str) {
    const s = str.trim().toLowerCase();
    if (s === "live" || s === "now" || s === "reset") return { type: "live" };
    const m = s.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/);
    if (!m) return null;
    let h = Number(m[1]);
    const min = m[2] ? Number(m[2]) : 0;
    const ampm = m[3];
    if (min > 59 || h > 23) return null;
    if (ampm === "pm" && h < 12) h += 12;
    if (ampm === "am" && h === 12) h = 0;
    return { type: "sec", sec: h * 3600 + min * 60 };
  }

  let pendingConfirmCommand = null;

  function buildDidYouMean(missingQuery, buildCmd, notFoundMsg) {
    const suggestions = findStationSuggestions(missingQuery, 3);
    if (!suggestions.length) {
      pendingConfirmCommand = null;
      return { html: `<p>${notFoundMsg}</p>` };
    }
    const { metroData, isDark } = app().getState();
    const { getStationName } = app().helpers;
    pendingConfirmCommand = buildCmd(getStationName(suggestions[0]));

    const btns = suggestions
      .map((st) => {
        const primaryRoute = metroData?.routes?.[(st.lines || [])[0]];
        const textColor = primaryRoute ? getReadableColor(primaryRoute.color, isDark) : "var(--accent)";
        const dots = (st.lines || [])
          .map((lid) => `<span class="line-dot bot-st-dot" style="background:${metroData?.routes?.[lid]?.color || "#888"}"></span>`)
          .join("");
        const cmd = buildCmd(getStationName(st));
        return `<button class="bot-chip-inline bot-suggest-btn" data-run="${escapeHtml(cmd)}" style="color:${textColor}">${dots}<span>${escapeHtml(
          getStationName(st)
        )}</span></button>`;
      })
      .join(" ");

    return {
      html: `<p>${notFoundMsg} Did you mean:</p><div class="bot-pills-wrap">${btns}</div><p class="bot-muted" style="margin-top:6px">Tap a station or reply <strong>yes</strong> for <strong>${escapeHtml(
        getStationName(suggestions[0])
      )}</strong>.</p>`,
    };
  }

  // Command handlers returning { html, actions? }
  async function handleCommand(rawInput) {
    const input = rawInput.trim();
    if (!input) return null;

    if (pendingConfirmCommand && /^(y|yes|yeah|yep|sure|ok|1)$/i.test(input)) {
      const cmdToRun = pendingConfirmCommand;
      pendingConfirmCommand = null;
      return handleCommand(cmdToRun);
    }
    if (!input.startsWith("/")) {
      pendingConfirmCommand = null;
    }

    const state = app().getState();
    const { metroData, simSec, cities, currentCityId, effectiveServiceDay } = state;
    const { getStationName, getDepotName, getTripHeadsign, formatHHMM, computeActiveTrains, haversineKm } =
      app().helpers;

    // 1. Slash commands
    if (input.startsWith("/")) {
      const spaceIdx = input.indexOf(" ");
      const cmd = (spaceIdx === -1 ? input : input.slice(0, spaceIdx)).toLowerCase();
      const arg = spaceIdx === -1 ? "" : input.slice(spaceIdx + 1).trim();

      switch (cmd) {
        case "/help": {
          const listHtml = COMMANDS.slice(0, 10)
            .map(
              (c) =>
                `<div class="bot-cmd-row"><button class="bot-chip-inline" data-fill="${escapeHtml(
                  c.cmd + (c.usage.includes("<") ? " " : "")
                )}">${escapeHtml(c.cmd)}</button> <span>${escapeHtml(c.desc)}</span></div>`
            )
            .join("");
          return {
            html: `<p>Here are the main commands you can type (or just ask in plain English):</p><div class="bot-cmd-list">${listHtml}</div>`,
          };
        }

        case "/about": {
          app().openAbout();
          return {
            html: `<p><strong>MetroPulse</strong> simulates train positions in real time from official GTFS timetables (no public live GPS feed exists in India). I've opened the <strong>Sources</strong> modal for you.</p>`,
          };
        }

        case "/status": {
          if (!metroData) return { html: `<p>Still loading city timetable data…</p>` };
          const trains = computeActiveTrains(simSec);
          const cityName = cities[currentCityId]?.name || currentCityId;
          const byLine = {};
          for (const t of trains) {
            byLine[t.trip.r] = (byLine[t.trip.r] || 0) + 1;
          }
          const breakdown = Object.entries(byLine)
            .map(([rid, cnt]) => {
              const r = metroData.routes[rid];
              return `<span class="bot-pill" style="border-color:${r?.color || "#888"}"><span class="line-dot" style="background:${r?.color || "#888"}"></span>${escapeHtml(r?.short_name || rid)}: ${cnt}</span>`;
            })
            .join(" ");
          return {
            html: `<p><strong>${escapeHtml(cityName)}</strong> at <strong>${formatHHMM(simSec)}</strong> (${escapeHtml(effectiveServiceDay)} schedule): <strong>${trains.length}</strong> active scheduled trains.</p>${breakdown ? `<div class="bot-pills-wrap">${breakdown}</div>` : ""}`,
          };
        }

        case "/city": {
          if (!arg) {
            const btns = Object.values(cities)
              .map((c) => `<button class="bot-chip-inline" data-run="/city ${escapeHtml(c.name)}">${escapeHtml(c.name)}</button>`)
              .join(" ");
            return { html: `<p>Which city would you like to switch to?</p><div class="bot-pills-wrap">${btns}</div>` };
          }
          const city = findCity(arg);
          if (!city) return { html: `<p>Couldn't find a metro city matching "<strong>${escapeHtml(arg)}</strong>". Try Bengaluru, Delhi, Mumbai, Chennai, Hyderabad, Kolkata, Kochi, or Jaipur.</p>` };
          await app().switchCity(city.id);
          return { html: `<p>Switched to <strong>${escapeHtml(city.name)}</strong> (${escapeHtml(city.subtitle)}).</p>`, closeDrawer: true };
        }

        case "/next": {
          if (!metroData) return { html: `<p>Data is still loading…</p>` };
          if (!arg) return { html: `<p>Usage: <code>/next &lt;station&gt;</code> — e.g. <code>/next Indiranagar</code></p>` };
          const st = findStation(arg);
          if (!st) {
            return buildDidYouMean(
              arg,
              (name) => `/next ${name}`,
              `No station found matching "<strong>${escapeHtml(arg)}</strong>".`
            );
          }
          app().openStation(st.id);

          const svc = effectiveServiceDay;
          const upcoming = [];
          for (const trip of metroData.trips) {
            if (trip.s !== svc) continue;
            for (let i = 0; i < trip.st.length - 1; i++) {
              const [sid, , dep] = trip.st[i];
              if (sid !== st.id) continue;
              if (dep >= simSec && dep <= simSec + 3600) {
                upcoming.push({ trip, dep });
                break;
              }
            }
          }
          upcoming.sort((a, b) => a.dep - b.dep);
          if (!upcoming.length) {
            return { html: `<p>No scheduled departures from <strong>${escapeHtml(getStationName(st))}</strong> in the next 60 minutes (${escapeHtml(svc)}).</p>` };
          }
          const rows = upcoming.slice(0, 5).map(({ trip, dep }) => {
            const r = metroData.routes[trip.r];
            const wait = Math.max(0, Math.round((dep - simSec) / 60));
            return `<div class="bot-dep-row"><span class="line-dot" style="background:${r?.color || "#888"}"></span><span><strong>${escapeHtml(r?.short_name || trip.r)}</strong> → ${escapeHtml(getTripHeadsign(trip))}</span><span class="bot-dep-time">${wait === 0 ? "Now" : `${wait}m`} (${formatHHMM(dep)})</span></div>`;
          }).join("");
          return {
            html: `<p>Next departures from ${renderStationLink(st)}:</p>${rows}`,
            closeDrawer: true,
          };
        }

        case "/firstlast": {
          if (!metroData) return { html: `<p>Data is still loading…</p>` };
          if (!arg) return { html: `<p>Usage: <code>/firstlast &lt;station&gt;</code></p>` };
          const st = findStation(arg);
          if (!st) {
            return buildDidYouMean(
              arg,
              (name) => `/firstlast ${name}`,
              `No station found matching "<strong>${escapeHtml(arg)}</strong>".`
            );
          }
          const svc = effectiveServiceDay;
          const byRoute = {};
          for (const trip of metroData.trips) {
            if (trip.s !== svc) continue;
            for (let i = 0; i < trip.st.length - 1; i++) {
              const [sid, , dep] = trip.st[i];
              if (sid !== st.id) continue;
              if (!byRoute[trip.r]) byRoute[trip.r] = { first: dep, last: dep };
              else {
                if (dep < byRoute[trip.r].first) byRoute[trip.r].first = dep;
                if (dep > byRoute[trip.r].last) byRoute[trip.r].last = dep;
              }
            }
          }
          const rows = Object.entries(byRoute).map(([rid, mm]) => {
            const r = metroData.routes[rid];
            return `<div class="bot-dep-row"><span class="line-dot" style="background:${r?.color || "#888"}"></span><span><strong>${escapeHtml(r?.short_name || rid)} Line</strong></span><span>First: <strong>${formatHHMM(mm.first)}</strong> · Last: <strong>${formatHHMM(mm.last)}</strong></span></div>`;
          }).join("");
          return {
            html: rows
              ? `<p>First & last trains at ${renderStationLink(st)} (${escapeHtml(svc)}):</p>${rows}`
              : `<p>No scheduled departures found for ${escapeHtml(getStationName(st))} on ${escapeHtml(svc)}.</p>`,
          };
        }

        case "/route": {
          if (!metroData) return { html: `<p>Data is still loading…</p>` };
          const parts = arg.split(/\s+(?:to|->|→)\s+/i);
          if (parts.length < 2 || !parts[0].trim() || !parts[1].trim()) {
            return { html: `<p>Usage: <code>/route &lt;from&gt; to &lt;to&gt;</code> — e.g. <code>/route Indiranagar to Majestic</code></p>` };
          }
          const fromRaw = parts[0].trim();
          const toRaw = parts.slice(1).join(" to ").trim();
          const fromSt = findStation(fromRaw);
          const toSt = findStation(toRaw);
          if (!fromSt) {
            return buildDidYouMean(
              fromRaw,
              (name) => `/route ${name} to ${toSt ? getStationName(toSt) : toRaw}`,
              `Couldn't find origin station "<strong>${escapeHtml(fromRaw)}</strong>".`
            );
          }
          if (!toSt) {
            return buildDidYouMean(
              toRaw,
              (name) => `/route ${getStationName(fromSt)} to ${name}`,
              `Couldn't find destination station "<strong>${escapeHtml(toRaw)}</strong>".`
            );
          }
          if (fromSt.id === toSt.id) {
            app().openStation(fromSt.id);
            return { html: `<p>You're already at <strong>${escapeHtml(getStationName(fromSt))}</strong>!</p>` };
          }
          const plan = app().showRouteOnMap(fromSt.id, toSt.id);
          if (!plan) {
            return { html: `<p>No connected metro route found between <strong>${escapeHtml(getStationName(fromSt))}</strong> and <strong>${escapeHtml(getStationName(toSt))}</strong>.</p>` };
          }
          const segHtml = plan.segments.map((seg, idx) => {
            const r = metroData.routes[seg.routeId];
            const sA = metroData.stations[seg.stations[0]];
            const sB = metroData.stations[seg.stations[seg.stations.length - 1]];
            const stopsCount = seg.stations.length - 1;
            const prefix = idx === 0 ? "Board" : "Transfer to";
            return `<div class="bot-route-seg"><span class="line-dot" style="background:${r?.color || "#888"}"></span><div><strong>${prefix} ${escapeHtml(r?.short_name || seg.routeId)} Line</strong> (${stopsCount} stop${stopsCount === 1 ? "" : "s"}, ~${Math.max(1, Math.round(seg.minutes))} min)<br/><span class="bot-muted">${renderStationLink(sA, seg.routeId)} → ${renderStationLink(sB, seg.routeId)}</span></div></div>`;
          }).join("");
          return {
            html: `<p><strong>Route:</strong> ${escapeHtml(getStationName(fromSt))} → ${escapeHtml(getStationName(toSt))} (~<strong>${plan.estMinutes} min</strong>, ${plan.totalStops} stops, ${plan.transfers} transfer${plan.transfers === 1 ? "" : "s"})</p>${segHtml}`,
            closeDrawer: true,
          };
        }

        case "/nearest": {
          if (!metroData) return { html: `<p>Data is still loading…</p>` };
          let loc = state.userLocation;
          if (!loc) {
            try {
              loc = await app().locateUser();
            } catch (_) {
              return { html: `<p>Location access is disabled or unavailable. Enable browser location to find the nearest metro station.</p>` };
            }
          }
          const ranked = Object.values(metroData.stations)
            .map((st) => ({ st, km: haversineKm(loc[0], loc[1], st.lon, st.lat) }))
            .sort((a, b) => a.km - b.km)
            .slice(0, 3);
          if (ranked[0]) app().openStation(ranked[0].st.id);
          const rows = ranked.map(({ st, km }) => {
            const mins = Math.max(1, Math.round((km / 4.5) * 60));
            return `<div class="bot-dep-row">${renderStationLink(st)}<span>${km.toFixed(2)} km (~${mins} min walk)</span></div>`;
          }).join("");
          return { html: `<p>Nearest metro stations to you:</p>${rows}`, closeDrawer: true };
        }

        case "/follow": {
          if (!metroData) return { html: `<p>Data is still loading…</p>` };
          const trains = computeActiveTrains(simSec);
          if (!trains.length) return { html: `<p>No trains are currently running at ${formatHHMM(simSec)}.</p>` };
          let match = null;
          if (arg) {
            const route = findRoute(arg);
            if (route) match = trains.find((t) => t.trip.r === route.id);
            if (!match) match = trains.find((t) => t.trip.id.toLowerCase().includes(arg.toLowerCase()));
          } else {
            match = trains[0];
          }
          if (!match) return { html: `<p>No active train found matching "<strong>${escapeHtml(arg)}</strong>" right now.</p>` };
          app().openTrain(match.trip.id, true);
          const r = metroData.routes[match.trip.r];
          return {
            html: `<p>Now following <strong>${escapeHtml(r?.short_name || match.trip.r)} Line</strong> train → <strong>${escapeHtml(getTripHeadsign(match.trip))}</strong> (${escapeHtml(match.status)}).</p>`,
            closeDrawer: true,
          };
        }

        case "/focus": {
          if (!metroData || !arg) return { html: `<p>Usage: <code>/focus &lt;station, line, or depot&gt;</code></p>` };
          const st = findStation(arg);
          if (st) {
            app().openStation(st.id);
            return { html: `<p>Focused on station ${renderStationLink(st)}.</p>`, closeDrawer: true };
          }
          const rt = findRoute(arg);
          if (rt) {
            app().openLine(rt.id);
            return { html: `<p>Opened <strong>${escapeHtml(rt.short_name)} Line</strong> (${escapeHtml(rt.long_name || "")}).</p>`, closeDrawer: true };
          }
          const dp = findDepot(arg);
          if (dp) {
            app().openDepot(dp.id);
            return { html: `<p>Focused on depot <strong>${escapeHtml(getDepotName(dp))}</strong>.</p>`, closeDrawer: true };
          }
          return buildDidYouMean(
            arg,
            (name) => `/focus ${name}`,
            `Couldn't find any station, line, or depot matching "<strong>${escapeHtml(arg)}</strong>".`
          );
        }

        case "/filter": {
          if (!metroData) return { html: `<p>Data is still loading…</p>` };
          if (!arg || arg.toLowerCase() === "all") {
            const allIds = Object.keys(metroData.routes);
            app().setLineFilter(allIds);
            return { html: `<p>Showing <strong>all ${allIds.length} metro lines</strong>.</p>`, closeDrawer: true };
          }
          const tokens = arg.split(/[,&+]|\band\b/i).map((s) => s.trim()).filter(Boolean);
          const matchedIds = [];
          for (const tok of tokens) {
            const rt = findRoute(tok);
            if (rt && !matchedIds.includes(rt.id)) matchedIds.push(rt.id);
          }
          if (!matchedIds.length) return { html: `<p>No lines matched "<strong>${escapeHtml(arg)}</strong>".</p>` };
          app().setLineFilter(matchedIds);
          const names = matchedIds.map((id) => metroData.routes[id].short_name).join(", ");
          return { html: `<p>Filtered map to: <strong>${escapeHtml(names)} Line</strong>.</p>`, closeDrawer: true };
        }

        case "/layer": {
          const tokens = arg.toLowerCase().split(/\s+/).filter(Boolean);
          if (!tokens.length) return { html: `<p>Usage: <code>/layer &lt;trains|lines|stations|labels|depots&gt; &lt;on|off&gt;</code></p>` };
          const layerAliases = {
            train: "trains", trains: "trains",
            line: "lines", lines: "lines",
            station: "stations", stations: "stations",
            label: "labels", labels: "labels", names: "labels",
            depot: "depots", depots: "depots",
          };
          const layerKey = layerAliases[tokens[0]];
          if (!layerKey) return { html: `<p>Unknown layer "${escapeHtml(tokens[0])}". Choose: trains, lines, stations, labels, or depots.</p>` };
          const off = tokens.includes("off") || tokens.includes("hide") || tokens.includes("false");
          const on = tokens.includes("on") || tokens.includes("show") || tokens.includes("true") || !off;
          app().setLayerVisibility(layerKey, on);
          return { html: `<p>Turned <strong>${escapeHtml(layerKey)}</strong> layer <strong>${on ? "ON" : "OFF"}</strong>.</p>`, closeDrawer: true };
        }

        case "/time": {
          if (!arg) return { html: `<p>Usage: <code>/time 08:30</code> or <code>/time live</code></p>` };
          const parsed = parseTimeString(arg);
          if (!parsed) return { html: `<p>Couldn't parse time "<strong>${escapeHtml(arg)}</strong>". Try <code>08:30</code>, <code>6:15 pm</code>, or <code>live</code>.</p>` };
          if (parsed.type === "live") {
            app().setSimTime(null);
            return { html: `<p>Reset simulation to <strong>Current IST Time</strong>.</p>`, closeDrawer: true };
          }
          app().setSimTime(parsed.sec);
          return { html: `<p>Jumped schedule simulation to <strong>${formatHHMM(parsed.sec)}</strong>.</p>`, closeDrawer: true };
        }

        case "/speed": {
          const num = parseInt(arg, 10);
          if (![1, 10, 60].includes(num)) {
            return { html: `<p>Choose a simulation speed: <button class="bot-chip-inline" data-run="/speed 1x">1×</button> <button class="bot-chip-inline" data-run="/speed 10x">10×</button> <button class="bot-chip-inline" data-run="/speed 60x">60×</button></p>` };
          }
          app().setSimSpeed(num);
          return { html: `<p>Simulation speed set to <strong>${num}×</strong>.</p>`, closeDrawer: true };
        }

        case "/day": {
          const d = arg.toLowerCase();
          const mapDay = {
            auto: "auto",
            weekday: "weekday",
            mon: "weekday",
            sat: "saturday",
            saturday: "saturday",
            sun: "sunday",
            sunday: "sunday",
          };
          const target = mapDay[d];
          if (!target || !app().setServiceDay(target)) {
            return { html: `<p>Available service days for this city: <code>auto</code>, <code>weekday</code>, <code>saturday</code>, <code>sunday</code> (depending on GTFS data).</p>` };
          }
          return { html: `<p>Switched service schedule to <strong>${escapeHtml(target)}</strong>.</p>`, closeDrawer: true };
        }

        case "/theme": {
          const t = arg.toLowerCase();
          if (t === "dark" || t === "night") {
            app().setTheme(true);
            return { html: `<p>Switched to <strong>dark mode</strong>.</p>`, closeDrawer: true };
          }
          if (t === "light" || t === "day") {
            app().setTheme(false);
            return { html: `<p>Switched to <strong>light mode</strong>.</p>`, closeDrawer: true };
          }
          app().setTheme(!state.isDark);
          return { html: `<p>Toggled map theme to <strong>${!state.isDark ? "dark" : "light"} mode</strong>.</p>`, closeDrawer: true };
        }

        case "/lang": {
          const l = arg.toLowerCase();
          const target = l === "en" || l === "english" ? "en" : "regional";
          app().setLanguage(target);
          return { html: `<p>Switched language to <strong>${target === "en" ? "English" : "Regional"}</strong>.</p>` };
        }

        default:
          return { html: `<p>Unknown command <code>${escapeHtml(cmd)}</code>. Type <code>/help</code> to see all commands.</p>` };
      }
    }

    // 2. Natural Language Intent Parser (offline NLU)
    const lower = input.toLowerCase();

    if (/^(hi|hello|hey|namaste|help)\b/i.test(lower)) {
      return handleCommand("/help");
    }
    if (/\b(dark|night)\s*(mode|theme)\b/i.test(lower)) return handleCommand("/theme dark");
    if (/\b(light|day)\s*(mode|theme)\b/i.test(lower)) return handleCommand("/theme light");
    if (/\b(nearest|closest)\b.*\b(station|metro|stop)\b|\bnear me\b/i.test(lower)) {
      return handleCommand("/nearest");
    }
    if (/\b(how many trains|active trains|status|running now)\b/i.test(lower)) {
      return handleCommand("/status");
    }
    if (/\b(live time|reset time|current time|now)\b/i.test(lower) && /\b(time|reset|live)\b/i.test(lower)) {
      return handleCommand("/time live");
    }
    const speedMatch = lower.match(/\b(1|10|60)\s*x\b/);
    if (speedMatch) return handleCommand(`/speed ${speedMatch[1]}`);

    // Route pattern: "from X to Y" or "X to Y"
    const routeMatch = input.match(/(?:route\s+from|how\s+(?:to|do\s+i)\s+(?:go|get|travel)\s+from|directions\s+from|from)\s+(.+?)\s+to\s+(.+)/i);
    if (routeMatch) {
      return handleCommand(`/route ${routeMatch[1]} to ${routeMatch[2]}`);
    }

    // Next train pattern
    const nextMatch = input.match(/(?:next\s+(?:train|metro|departures?)\s+(?:at|from|in)\s+|departures?\s+(?:at|from)\s+)(.+)/i);
    if (nextMatch) {
      return handleCommand(`/next ${nextMatch[1]}`);
    }

    // First/last train pattern
    const flMatch = input.match(/(?:first|last)\s+(?:train|metro)\s+(?:at|from|for)\s+(.+)/i);
    if (flMatch) {
      return handleCommand(`/firstlast ${flMatch[1]}`);
    }

    // Switch city pattern (e.g. "switch to bangalore", "change city to hyderabad", "open delhi metro", or just "bangalore")
    const cityMatch = input.match(/^(?:(?:switch|change|go)\s+(?:city\s+)?(?:to\s+)?|open\s+|show\s+)?([a-z\s]+?)(?:\s+metro)?[.!?]*$/i);
    if (cityMatch) {
      const matchedCity = findCity(cityMatch[1]);
      if (matchedCity) {
        return handleCommand(`/city ${matchedCity.id}`);
      }
    }

    // Follow train pattern
    const followMatch = input.match(/(?:follow|track)\s+(?:the\s+)?(.+)/i);
    if (followMatch) {
      return handleCommand(`/follow ${followMatch[1]}`);
    }

    // Layer toggle pattern
    const layerMatch = lower.match(/\b(hide|show|turn off|turn on)\s+(trains|lines|stations|labels|depots)\b/);
    if (layerMatch) {
      const onOff = layerMatch[1].includes("hide") || layerMatch[1].includes("off") ? "off" : "on";
      return handleCommand(`/layer ${layerMatch[2]} ${onOff}`);
    }

    // Time jump pattern
    const timeMatch = lower.match(/\b(?:jump\s+to|set\s+time\s+to|time\s+to|at)\s+(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\b/i);
    if (timeMatch) {
      return handleCommand(`/time ${timeMatch[1]}`);
    }

    // Direct station/line/depot mention fallback
    const maybeStation = findStation(input);
    if (maybeStation) {
      return handleCommand(`/next ${maybeStation.name}`);
    }
    const maybeRoute = findRoute(input);
    if (maybeRoute) {
      return handleCommand(`/focus ${maybeRoute.short_name}`);
    }

    // 3. Optional AI LLM Fallback (if user added an API key)
    const apiKey = localStorage.getItem(STORAGE_AI_KEY);
    if (apiKey) {
      return await callExternalLLM(input, apiKey);
    }

    return {
      html: `<p>I'm not sure how to handle that yet. Try a command like <code>/route Indiranagar to Majestic</code>, <code>/next MG Road</code>, <code>/city Delhi</code>, or click <strong>⚙️</strong> to connect an AI API key for open-ended questions.</p>`,
    };
  }

  async function callExternalLLM(userMsg, apiKey) {
    const provider = localStorage.getItem(STORAGE_AI_PROVIDER) || "gemini";
    const { currentCityId, cities, metroData, simSec, effectiveServiceDay } = app().getState();
    const cityName = cities[currentCityId]?.name || currentCityId;
    const lineNames = metroData ? Object.values(metroData.routes).map((r) => r.short_name).join(", ") : "";
    const systemPrompt = `You are MetroPulse AI, a concise assistant for an Indian Metro GTFS map app. Current city: ${cityName}. Lines: ${lineNames}. Sim time: ${app().helpers.formatHHMM(simSec)} (${effectiveServiceDay}). If the user wants to run a map command, respond with JSON: {"reply":"...","command":"/route ..."} otherwise {"reply":"..."}.`;

    try {
      let text = "";
      if (provider === "openai") {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userMsg },
            ],
            temperature: 0.4,
          }),
        });
        const data = await res.json();
        text = data.choices?.[0]?.message?.content || "";
      } else {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nUser: ${userMsg}` }] }],
            }),
          }
        );
        const data = await res.json();
        text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      }

      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[0]);
          if (parsed.command && parsed.command.startsWith("/")) {
            const cmdRes = await handleCommand(parsed.command);
            return {
              html: `<p>${escapeHtml(parsed.reply || "")}</p>${cmdRes?.html || ""}`,
              closeDrawer: Boolean(cmdRes?.closeDrawer),
            };
          }
          if (parsed.reply) return { html: `<p>${escapeHtml(parsed.reply)}</p>` };
        } catch (_) {}
      }
      return { html: `<p>${escapeHtml(text || "No response from AI provider.")}</p>` };
    } catch (err) {
      return { html: `<p>AI request failed: ${escapeHtml(err.message)}</p>` };
    }
  }

  // UI Initialization
  function initChatbotUI() {
    const toggleBtn = document.getElementById("chatToggleBtn");
    const drawer = document.getElementById("chatDrawer");
    const closeBtn = document.getElementById("closeChatBtn");
    const settingsBtn = document.getElementById("chatSettingsBtn");
    const settingsBox = document.getElementById("chatSettingsBox");
    const saveKeyBtn = document.getElementById("saveAiKeyBtn");
    const keyInput = document.getElementById("aiKeyInput");
    const providerSelect = document.getElementById("aiProviderSelect");
    const messagesEl = document.getElementById("chatMessages");
    const inputEl = document.getElementById("chatInput");
    const sendBtn = document.getElementById("chatSendBtn");
    const chipsEl = document.getElementById("chatQuickChips");
    const suggestEl = document.getElementById("chatSlashSuggest");

    if (!toggleBtn || !drawer) return;

    keyInput.value = localStorage.getItem(STORAGE_AI_KEY) || "";
    providerSelect.value = localStorage.getItem(STORAGE_AI_PROVIDER) || "gemini";

    function appendMessage(role, html) {
      const msg = document.createElement("div");
      msg.className = `chat-msg ${role}`;
      msg.innerHTML = `<div class="chat-bubble">${html}</div>`;
      messagesEl.appendChild(msg);
      messagesEl.scrollTop = messagesEl.scrollHeight;

      msg.querySelectorAll("[data-station]").forEach((btn) => {
        btn.onclick = () => {
          app().openStation(btn.dataset.station);
          drawer.classList.add("hidden");
        };
      });
      msg.querySelectorAll("[data-run]").forEach((btn) => {
        btn.onclick = () => submitUserText(btn.dataset.run);
      });
      msg.querySelectorAll("[data-fill]").forEach((btn) => {
        btn.onclick = () => {
          inputEl.value = btn.dataset.fill;
          inputEl.focus();
          renderSlashSuggestions(inputEl.value);
        };
      });
    }

    async function submitUserText(text) {
      const clean = text.trim();
      if (!clean) return;
      suggestEl.classList.add("hidden");
      appendMessage("user", `<p>${escapeHtml(clean)}</p>`);
      inputEl.value = "";
      try {
        const res = await handleCommand(clean);
        if (res?.html) appendMessage("bot", res.html);
        if (res?.closeDrawer) {
          drawer.classList.add("hidden");
        }
      } catch (err) {
        appendMessage("bot", `<p>Something went wrong: ${escapeHtml(err?.message || "Failed to run command")}</p>`);
      }
    }

    function renderSlashSuggestions(val) {
      if (!val.startsWith("/")) {
        suggestEl.classList.add("hidden");
        return;
      }
      const q = val.slice(1).toLowerCase();
      const matches = COMMANDS.filter((c) => c.cmd.slice(1).startsWith(q)).slice(0, 6);
      if (!matches.length || val.includes(" ")) {
        suggestEl.classList.add("hidden");
        return;
      }
      suggestEl.innerHTML = matches
        .map(
          (c) =>
            `<button type="button" class="slash-item" data-cmd="${escapeHtml(c.cmd)}"><strong>${escapeHtml(
              c.usage
            )}</strong><span>${escapeHtml(c.desc)}</span></button>`
        )
        .join("");
      suggestEl.classList.remove("hidden");
      suggestEl.querySelectorAll(".slash-item").forEach((item) => {
        item.onclick = () => {
          const hasArgs = COMMANDS.find((c) => c.cmd === item.dataset.cmd)?.usage.includes("<");
          inputEl.value = item.dataset.cmd + (hasArgs ? " " : "");
          suggestEl.classList.add("hidden");
          inputEl.focus();
        };
      });
    }

    chipsEl.innerHTML = QUICK_PROMPTS.map(
      (q) => `<button type="button" class="chip" data-text="${escapeHtml(q.text)}">${escapeHtml(q.label)}</button>`
    ).join("");
    chipsEl.querySelectorAll(".chip").forEach((c) => {
      c.onclick = () => {
        if (c.dataset.text.endsWith(" ")) {
          inputEl.value = c.dataset.text;
          inputEl.focus();
        } else {
          submitUserText(c.dataset.text);
        }
      };
    });

    toggleBtn.onclick = () => {
      drawer.classList.toggle("hidden");
      if (!drawer.classList.contains("hidden")) {
        inputEl.focus();
        if (!messagesEl.children.length) {
          appendMessage(
            "bot",
            `<p>Hi! I'm <strong>MetroPulse AI</strong>. Ask me for routes, next trains, nearest stations, or control the map with <code>/help</code>.</p>`
          );
        }
      }
    };

    closeBtn.onclick = () => drawer.classList.add("hidden");
    settingsBtn.onclick = () => settingsBox.classList.toggle("hidden");
    saveKeyBtn.onclick = () => {
      const k = keyInput.value.trim();
      if (k) localStorage.setItem(STORAGE_AI_KEY, k);
      else localStorage.removeItem(STORAGE_AI_KEY);
      localStorage.setItem(STORAGE_AI_PROVIDER, providerSelect.value);
      settingsBox.classList.add("hidden");
      appendMessage("bot", `<p>${k ? "Saved AI API key locally in browser storage." : "Cleared AI API key."}</p>`);
    };

    sendBtn.onclick = () => submitUserText(inputEl.value);
    inputEl.addEventListener("input", (e) => renderSlashSuggestions(e.target.value));
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitUserText(inputEl.value);
      }
    });

    // Click anywhere outside chat drawer or toggle button to close
    document.addEventListener("pointerdown", (e) => {
      if (!drawer.classList.contains("hidden") && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
        drawer.classList.add("hidden");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.classList.contains("hidden")) {
        drawer.classList.add("hidden");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbotUI);
  } else {
    initChatbotUI();
  }
})();
