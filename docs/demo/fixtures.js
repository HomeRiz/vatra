/*
 * A made-up house for the live demo of the Vatra panel: answers what the panel asks the
 * add-on for (api/...). Nothing leaves the browser. makeVatraDemo(lang) returns
 * { handle(path, method, body) -> data }.
 */
(function () {
  const H = 3600, D = 86400;
  const now = () => Date.now() / 1000;

  const TEXT = {
    en: {
      living: "Living room", bedroom: "Bedroom", kitchen: "Kitchen", office: "Office", hall: "Hallway",
      habit1: "You turn on the hallway light around 18:40 on weekdays (12 of 14 days). Create an automation?",
      habit2: "A few minutes after the front door opens, you turn on the hallway light (9 of 11 times).",
      habit3: "You turn off the living room TV around 23:30 every day (18 of 21 days).",
      hab_title: "New habit found",
      clean_title: "Clean up: old-printer?",
      clean_msg: "\"old-printer\" (3 entities) has been unavailable for 34 days. Disable it?",
      inv_title: "New invoice: Hidroelectrica",
      inv_msg: "267.04 lei for 231 kWh (1.156 lei/kWh), 24 Oct – 23 Nov. You used 6% less per day than in the previous period. Most of the measured: Heat pump – 96 lei (83 kWh).",
      b_create: "Create", b_not: "Not a habit", b_never: "Never for this device", b_yes: "Disable", b_keep: "Keep", b_ok: "OK",
      alert_title: "Device offline", washer: "Washing machine plug",
      find1: "The water heater also heats at night", find1d: "Between 1 and 5 am it uses ~0.9 kWh while nobody uses hot water.",
      find2: "The bedroom window has been open for 2 hours", find2d: "It's 3 °C outside and the radiator is on.",
      find3: "The freezer runs more than usual", find3d: "Compressor on 64% of the time today (usually 41%). Is the door closed properly?",
      ag_energy: "Energy", ag_climate: "Climate", ag_security: "Security",
      rule1: "Lights off when everyone leaves", rule1l: "today, 08:12",
      rule2: "Hallway light at 18:40 on weekdays", rule2l: "yesterday, 18:40",
      done1: "Hallway light", done1r: "Habit: weekdays 18:40", done2: "Living room TV", done2r: "Asked Jarvis: \"turn off the TV\"",
      act1: "9 habits found from 48,213 changes.", act2: "Clean up: 1 device with no value for over 30 days.", act3: "Monthly report for 2026-11 sent.",
      heating: "Heating", eco: "eco", hybrid: "hybrid", gas: "gas",
      dev: ["Heat pump", "Fridge", "Water heater", "Home server", "Washing machine", "Living room TV", "Desk"],
      monthly: ["Electricity: 212 kWh measured, 245 lei (−8% vs the month before).", "Used most: Heat pump 96 lei, Fridge 38 lei, Water heater 31 lei.",
        "Gas: 98 m³, ~349 lei (+41% vs the month before).", "Total energy: ~594 lei.", "6 new alerts, all fixed.", "3 habits found, 2 automations created."],
      weekly: ["2 new automations from your habits.", "Electricity this month so far: 74 lei; whole month estimate ~258 lei.", "Most active: the living room and the kitchen."],
      phone: "Alex's phone", person1: "Alex", person2: "Maria",
      areas: ["Bedroom", "Hallway", "Kitchen", "Living room", "Office"],
      demo: "This is a demo: nothing changes.",
      chat: [
        [/cost|price|lei|money|server/i, "This month so far the heat pump cost 96 lei (83 kWh) and the home server 10 lei. At this pace the month comes to about 258 lei for electricity plus ~389 lei for gas."],
        [/home|anyone|who/i, "Maria is home, Alex is at work and should be back around 17:30."],
        [/temp|warm|cold|heat/i, "It's 21.4 °C in the living room and 19.8 °C in the bedroom. The heating is on eco; outside it's 3 °C."],
        [/alert|wrong|problem/i, "One thing: the washing machine plug has been offline since this morning. Everything else is fine."],
        [/./, "In this demo I only know the made-up house: ask me what something cost, who's home, the temperature or if anything is wrong."],
      ],
    },
    ro: {
      living: "Living", bedroom: "Dormitor", kitchen: "Bucătărie", office: "Birou", hall: "Hol",
      habit1: "Aprinzi lumina pe hol în jur de 18:40 în zilele lucrătoare (12 din 14 zile). Creez o automatizare?",
      habit2: "La câteva minute după ce se deschide ușa de la intrare, aprinzi lumina pe hol (de 9 ori din 11).",
      habit3: "Oprești TV-ul din living în jur de 23:30 în fiecare zi (18 din 21 de zile).",
      hab_title: "Obicei nou găsit",
      clean_title: "Curățenie: old-printer?",
      clean_msg: "„old-printer” (3 entități) nu e disponibil de 34 de zile. Îl dezactivez?",
      inv_title: "Factură nouă: Hidroelectrica",
      inv_msg: "267,04 lei pentru 231 kWh (1,156 lei/kWh), 24 oct. – 23 nov. Ai consumat cu 6% mai puțin pe zi decât în perioada anterioară. Cel mai mult dintre cele măsurate: Pompa de căldură – 96 lei (83 kWh).",
      b_create: "Creează", b_not: "Nu e obicei", b_never: "Niciodată pentru dispozitivul ăsta", b_yes: "Dezactivează", b_keep: "Păstrează", b_ok: "OK",
      alert_title: "Dispozitiv offline", washer: "Priza mașinii de spălat",
      find1: "Boilerul încălzește și noaptea", find1d: "Între 01:00 și 05:00 consumă ~0,9 kWh fără ca cineva să folosească apa caldă.",
      find2: "Fereastra din dormitor e deschisă de 2 ore", find2d: "Afară sunt 3 °C, iar caloriferul e pornit.",
      find3: "Congelatorul merge mai mult ca de obicei", find3d: "Compresorul a mers 64% din timp azi (de obicei 41%). E ușa bine închisă?",
      ag_energy: "Energie", ag_climate: "Climă", ag_security: "Securitate",
      rule1: "Lumini stinse când pleacă toată lumea", rule1l: "azi, 08:12",
      rule2: "Lumina pe hol la 18:40 în zilele lucrătoare", rule2l: "ieri, 18:40",
      done1: "Lumina pe hol", done1r: "Obicei: zile lucrătoare 18:40", done2: "TV living", done2r: "Cerut lui Jarvis: „oprește televizorul”",
      act1: "9 obiceiuri găsite din 48.213 schimbări.", act2: "Curățenie: 1 dispozitiv fără valoare de peste 30 de zile.", act3: "Raportul lunar pentru 2026-11 a fost trimis.",
      heating: "Încălzire", eco: "eco", hybrid: "hybrid", gas: "gaz",
      dev: ["Pompa de căldură", "Frigider", "Boiler", "Server", "Mașina de spălat", "TV living", "Birou"],
      monthly: ["Curent: 212 kWh măsurați, 245 lei (−8% față de luna anterioară).", "Cel mai mult: Pompa de căldură 96 lei, Frigider 38 lei, Boiler 31 lei.",
        "Gaz: 98 m³, ~349 lei (+41% față de luna anterioară).", "Total energie: ~594 lei.", "6 alerte noi, toate rezolvate.", "3 obiceiuri găsite, 2 automatizări create."],
      weekly: ["2 automatizări noi din obiceiurile tale.", "Curent luna asta până acum: 74 lei; estimare pe toată luna ~258 lei.", "Cele mai active: livingul și bucătăria."],
      phone: "Telefonul lui Alex", person1: "Alex", person2: "Maria",
      areas: ["Birou", "Bucătărie", "Dormitor", "Hol", "Living"],
      demo: "E un demo: nu se schimbă nimic.",
      chat: [
        [/cost|pre[țt]|lei|bani|server/i, "Luna asta, până acum, pompa de căldură a costat 96 lei (83 kWh), iar serverul 10 lei. În ritmul ăsta, luna vine cam 258 lei la curent și ~389 lei la gaz."],
        [/acas|cine|cineva/i, "Maria e acasă, Alex e la serviciu și ar trebui să ajungă pe la 17:30."],
        [/temp|cald|frig|[îi]nc[ăa]lz/i, "În living sunt 21,4 °C, în dormitor 19,8 °C. Încălzirea e pe eco, afară sunt 3 °C."],
        [/alert|problem|ceva/i, "Un singur lucru: priza mașinii de spălat e offline de azi-dimineață. În rest, totul e în regulă."],
        [/./, "În demo știu doar casa inventată: întreabă-mă cât a costat ceva, cine e acasă, ce temperatură e sau dacă e ceva în neregulă."],
      ],
    },
  };

  window.makeVatraDemo = function (lang) {
    const L = TEXT[lang] || TEXT.en;
    const t0 = now();
    let approvals = [
      { id: "a1", kind: "automation", title: L.hab_title, message: L.habit1, buttons: [["ok", L.b_create], ["no", L.b_not], ["never", L.b_never]] },
      { id: "a2", kind: "invoice", title: L.inv_title, message: L.inv_msg, buttons: [["seen", L.b_ok]] },
      { id: "a3", kind: "cleanup", title: L.clean_title, message: L.clean_msg, buttons: [["ok", L.b_yes], ["no", L.b_keep]] },
    ];
    let habits = [
      { id: "h1", description: L.habit1.split(".")[0] + ".", status: "proposed", confidence: 0.86, backtest: { hits: 12, fired: 13, extra: 1 } },
      { id: "h2", description: L.habit2, status: "new", confidence: 0.82, backtest: { hits: 9, fired: 10 } },
      { id: "h3", description: L.habit3, status: "created", confidence: 0.9, backtest: { hits: 18, fired: 18 } },
    ];
    const P = 1.156;
    const devKwh = [31.2, 12.4, 10.1, 8.7, 4.9, 3.6, 2.2];

    const status = () => ({
      connected: true, entities: 1248, language: lang,
      languages: [{ code: "en", name: "English", locale: "en-GB", coverage: 100 }, { code: "ro", name: "Română", locale: "ro-RO", coverage: 100 },
        { code: "hu", name: "Magyar", locale: "hu-HU", coverage: 100 }, { code: "es", name: "Español", locale: "es-ES", coverage: 100 },
        { code: "it", name: "Italiano", locale: "it-IT", coverage: 100 }],
      memory: { transitions: 48213, days: 41, import: "done", last_learning: t0 - 2 * H },
      pending: approvals.length, llm: { calls: 37 }, assistant: { enabled: true },
      findings: [
        { level: "warning", title: L.find3, message: L.find3d, tier_label: "unusual" },
      ],
      active_alerts: [{ key: "unavailable:switch.washer", level: "warning", title: L.alert_title, entity_name: L.washer, entity_id: "switch.washer_plug",
        group: "device:washer", group_name: L.washer, message: "", time: t0 - 5 * H }],
      history: [],
      automations: [{ name: L.rule1, enabled: true, last_action: L.rule1l }, { name: L.rule2, enabled: true, last_action: L.rule2l }],
      agents: { energy: { last_run: t0 - 3 * H, insights: 2, seconds: 14 }, climate: { last_run: t0 - 3 * H, insights: 1, seconds: 9 }, security: { last_run: t0 - 3 * H, insights: 0, seconds: 7 } },
      notifications: { mode: "normal", quiet_hours: "22-7", sent_today: 3, max_per_day: 12, queued: 0 },
      vacation: { mode: "auto", active: false }, habits: { mode: "notify", machine: [], ignored: 0 }, explained: {},
    });

    const insights = [
      { title: L.find1, detail: L.find1d, severity: "warning", agent_name: L.ag_energy, ts: t0 - 3 * H },
      { title: L.find2, detail: L.find2d, severity: "info", agent_name: L.ag_climate, ts: t0 - 3 * H },
    ];

    const costs = () => ({
      start: "", end: "", kwh: 73.1, lei: +(73.1 * P).toFixed(2), paperless: true,
      price: { supplier: "Hidroelectrica", price: P, period_start: "2026-10-24", period_end: "2026-11-23", quantity: 231, url: "#" },
      devices: L.dev.map((n, i) => ({ name: n, kwh: devKwh[i], lei: +(devKwh[i] * P).toFixed(2) })),
      gas: { m3: 31.6, lei: 112.5, price: 3.56, supplier: "E·ON România",
        months: [{ month: "2026-09", m3: 22.3 }, { month: "2026-10", m3: 63.5 }, { month: "2026-11", m3: 98.2 }],
        invoices: [{ month: "2026-10", lei: 44.37 }, { month: "2026-11", lei: 266.31 }] },
      month: { month: new Date().toISOString().slice(0, 7), lei_estimate: 252.6, gas_lei_estimate: 389.4, total_estimate: 642.0 },
      invoices: [
        { supplier: "Hidroelectrica", period_start: "2026-10-24", period_end: "2026-11-23", quantity: 231, unit: "kWh", total: 267.04, price: P, url: "#" },
        { supplier: "Hidroelectrica", period_start: "2026-09-26", period_end: "2026-10-23", quantity: 205, unit: "kWh", total: 236.98, price: P, url: "#" },
      ],
    });

    const setup = () => ({
      can_save: false,
      options: { notify_services: ["notify.mobile_app_alex"], persons: ["person.alex", "person.maria"], modes: ["input_select.heating"],
        watch_only_areas: [], language: "auto", habits: "notify", site_context: "",
        assistant: { backend: "ollama", ollama_url: "http://192.168.1.50:11434", model: "qwen3:8b", num_ctx: 8192 } },
      detected: { notify: [{ service: "notify.mobile_app_alex", name: L.phone }], persons: [{ entity_id: "person.alex", name: L.person1 }, { entity_id: "person.maria", name: L.person2 }],
        modes: [{ entity_id: "input_select.heating", name: L.heating, options: [L.eco, L.hybrid, L.gas] }], areas: L.areas },
      assist: { host: "0bf38c22-ha-home-brain:8099", token: "demo" },
    });

    const handle = (path, method, body) => {
      const p = path.replace(/^\.?\/?/, "").split("?")[0];
      if (method !== "GET") {
        let m = /^api\/approvals\/(\w+)\//.exec(p);
        if (m) { approvals = approvals.filter((a) => a.id !== m[1]); return { message: L.demo }; }
        m = /^api\/habits\/(\w+)\/(\w+)/.exec(p);
        if (m) { habits = habits.map((h) => h.id === m[1] ? { ...h, status: m[2] === "create" ? "created" : m[2] === "reject" ? "rejected" : h.status } : h); return { message: L.demo }; }
        if (p === "api/chat") {
          const q = (body && body.message) || "";
          return { reply: L.chat.find(([re]) => re.test(q))[1], actions: [] };
        }
        return { message: L.demo };
      }
      switch (p) {
        case "api/status": return status();
        case "api/approvals": return approvals;
        case "api/habits": return habits;
        case "api/insights": return insights;
        case "api/costs": return costs();
        case "api/setup": return setup();
        case "api/modes": return { entities: ["input_select.heating"], items: [{ entity_id: "input_select.heating", name: L.heating, state: L.eco, since: t0 - 3 * H,
          today: { [L.eco]: 30600, [L.hybrid]: 12600, [L.gas]: 4500 }, week: { [L.eco]: 302400, [L.hybrid]: 172800, [L.gas]: 64800 }, prev_week: {}, changes_today: 4, changes_week: 29 }] };
        case "api/monthly": return { preview: { month: "2026-11", lines: L.monthly } };
        case "api/weekly": return { preview: { lines: L.weekly }, last: null };
        case "api/done": return [
          { id: "d1", name: L.done1, service: "light.turn_on", source: "habit", reason: L.done1r, ts: t0 - 20 * H, status: "done" },
          { id: "d2", name: L.done2, service: "media_player.turn_off", source: "jarvis", reason: L.done2r, ts: t0 - D, status: "done" }];
        case "api/activity": return [
          { kind: "learning", message: L.act1, ts: t0 - 2 * H }, { kind: "memorie", message: L.act2, ts: t0 - 2 * H }, { kind: "memorie", message: L.act3, ts: t0 - 15 * D }];
        case "api/health": return { ok: true };
        default: return [];
      }
    };
    return { handle };
  };
})();
