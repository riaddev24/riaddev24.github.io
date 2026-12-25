(() => {
  const $ = id => document.getElementById(id);
  const cities = [
    ["الرياض","Riyadh",24.7136,46.6753,"Asia/Riyadh"],
    ["مكة المكرمة","Mecca",21.4225,39.8262,"Asia/Riyadh"],
    ["المدينة المنورة","Medina",24.4672,39.6111,"Asia/Riyadh"],
    ["جدة","Jeddah",21.4858,39.1925,"Asia/Riyadh"],
    ["القاهرة","Cairo",30.0444,31.2357,"Africa/Cairo"],
    ["الرباط","Rabat",34.0209,-6.8416,"Africa/Casablanca"],
    ["الجزائر","Algiers",36.7538,3.0588,"Africa/Algiers"],
    ["تونس","Tunis",36.8065,10.1815,"Africa/Tunis"],
    ["دبي","Dubai",25.2048,55.2708,"Asia/Dubai"],
    ["أبوظبي","Abu Dhabi",24.4539,54.3773,"Asia/Dubai"],
    ["الدوحة","Doha",25.2854,51.531,"Asia/Qatar"],
    ["الكويت","Kuwait",29.3759,47.9774,"Asia/Kuwait"],
    ["المنامة","Manama",26.2235,50.5876,"Asia/Bahrain"],
    ["مسقط","Muscat",23.588,58.3829,"Asia/Muscat"],
    ["عمّان","Amman",31.9539,35.9106,"Asia/Amman"],
    ["القدس","Jerusalem",31.7683,35.2137,"Asia/Jerusalem"],
    ["بغداد","Baghdad",33.3152,44.3661,"Asia/Baghdad"],
    ["إسطنبول","Istanbul",41.0082,28.9784,"Europe/Istanbul"],
    ["لندن","London",51.5074,-0.1278,"Europe/London"],
    ["باريس","Paris",48.8566,2.3522,"Europe/Paris"],
    ["نيويورك","New York",40.7128,-74.006,"America/New_York"],
    ["الدار البيضاء","Casablanca",33.5731,-7.5898,"Africa/Casablanca"],
    ["مراكش","Marrakesh",31.6295,-7.9811,"Africa/Casablanca"],
    ["فاس","Fez",34.0331,-4.9991,"Africa/Casablanca"],
    ["طنجة","Tangier",35.7595,-5.8340,"Africa/Casablanca"],
    ["أكادير","Agadir",30.4278,-9.5981,"Africa/Casablanca"],
    ["مكناس","Meknes",33.8935,-5.5473,"Africa/Casablanca"],
    ["وجدة","Oujda",34.6814,-1.9086,"Africa/Casablanca"],
    ["وهران","Oran",35.6971,-0.6308,"Africa/Algiers"],
    ["قسنطينة","Constantine",36.3650,6.6147,"Africa/Algiers"],
    ["عنابة","Annaba",36.9000,7.7667,"Africa/Algiers"],
    ["سطيف","Setif",36.1911,5.4137,"Africa/Algiers"],
    ["بجاية","Bejaia",36.7509,5.0567,"Africa/Algiers"],
    ["تلمسان","Tlemcen",34.8828,-1.3167,"Africa/Algiers"],
    ["باتنة","Batna",35.5550,6.1742,"Africa/Algiers"],
    ["صفاقس","Sfax",34.7406,10.7603,"Africa/Tunis"],
    ["سوسة","Sousse",35.8256,10.6369,"Africa/Tunis"],
    ["بنزرت","Bizerte",37.2744,9.8739,"Africa/Tunis"],
    ["طرابلس","Tripoli",32.8872,13.1913,"Africa/Tripoli"],
    ["بنغازي","Benghazi",32.1194,20.0868,"Africa/Tripoli"],
    ["الإسكندرية","Alexandria",31.2001,29.9187,"Africa/Cairo"],
    ["الجيزة","Giza",30.0131,31.2089,"Africa/Cairo"],
    ["الدمام","Dammam",26.4207,50.0888,"Asia/Riyadh"],
    ["الطائف","Taif",21.2703,40.4158,"Asia/Riyadh"],
    ["بيروت","Beirut",33.8938,35.5018,"Asia/Beirut"],
    ["دمشق","Damascus",33.5138,36.2765,"Asia/Damascus"],
    ["إربد","Irbid",32.5568,35.8469,"Asia/Amman"],
    ["ليون","Lyon",45.7640,4.8357,"Europe/Paris"],
    ["مرسيليا","Marseille",43.2965,5.3698,"Europe/Paris"],
    ["ليل","Lille",50.6292,3.0573,"Europe/Paris"],
    ["تولوز","Toulouse",43.6047,1.4442,"Europe/Paris"],
    ["بروكسل","Brussels",50.8503,4.3517,"Europe/Brussels"]
  ].map(([name,en,lat,lon,zone]) => ({name,en,lat,lon,zone}));
  const defaults = {method:"makkah", madhab:"1", format:"24", highLat:"angle", language:"ar", autoLocation:true};
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const validLoc = l => {
    try {
      if (!l || typeof l.name !== "string" || !Number.isFinite(l.lat) || !Number.isFinite(l.lon)
          || Math.abs(l.lat)>90 || Math.abs(l.lon)>180 || !l.zone) return false;
      new Intl.DateTimeFormat("en", {timeZone:l.zone});
      return true;
    } catch { return false; }
  };
  const storedLoc = read("salati.location", cities[0]);
  let loc = validLoc(storedLoc) ? storedLoc : cities[0];
  let settings = {...defaults, ...read("salati.settings", {})};
  const requestedCity = typeof SalatiCities !== "undefined" && SalatiCities.find(c => c.slug === new URLSearchParams(window.location?.search || "").get("city"));
  if (requestedCity) {
    loc = requestedCity;
    settings.autoLocation = false;
    save("salati.location", loc);
    save("salati.settings", settings);
  }
  if (!PrayerCalc.methods[settings.method]) settings.method = defaults.method;
  if (!["1","2"].includes(settings.madhab)) settings.madhab = "1";
  if (!["12","24"].includes(settings.format)) settings.format = "24";
  if (!["angle","middle","seventh"].includes(settings.highLat)) settings.highLat = "angle";
  if (!["ar","fr","en"].includes(settings.language)) settings.language = "ar";
  const tr = (key, values = {}) => Object.entries(values).reduce((s,[k,v]) => s.replaceAll("{"+k+"}",String(v)), salatiTranslate(key,settings.language));
  const names = Object.fromEntries(["fajr","sunrise","dhuhr","asr","maghrib","isha"].map(k => [k,k]));
  const icons = {fajr:"☾", sunrise:"☀", dhuhr:"☼", asr:"◐", maghrib:"◒", isha:"✦"};
  const keys = Object.keys(names);
  const prayers = keys.filter(k => k !== "sunrise");
  let monthOffset = 0, calendarMode = "gregory", adhkarMode = "morning", lastDay = "", monthRows = [], cachedTimes, cachedTomorrow;
  let theme = read("salati.theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  if (!["dark","light"].includes(theme)) theme = "light";
  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    $("themeToggle").textContent = theme === "dark" ? "☀" : "☾";
    $("themeToggle").title = tr(theme === "dark" ? "light" : "dark");
    $("themeToggle").setAttribute("aria-label",$("themeToggle").title);
  }
  function translateUI() {
    document.documentElement.lang = settings.language;
    document.documentElement.dir = settings.language === "ar" ? "rtl" : "ltr";
    document.title = "salati4now | " + tr("prayerTimes");
    document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = tr(el.dataset.i18n));
    document.querySelectorAll("[data-label]").forEach(el => {
      el.setAttribute("aria-label",tr(el.dataset.label));
      if (el.tagName === "BUTTON") el.title = tr(el.dataset.label);
    });
    document.querySelectorAll("[data-placeholder]").forEach(el => el.placeholder = tr(el.dataset.placeholder));
    $("prevMonth").setAttribute("aria-label",tr("prev"));
    $("nextMonth").setAttribute("aria-label",tr("next"));
    for (const option of $("method").options) option.textContent = tr(option.value);
    applyTheme();
  }
  function cityName(city) {
    if (city.current) return tr("currentLocation");
    const french = {Riyadh:"Riyad",Mecca:"La Mecque",Medina:"Médine",Jeddah:"Djeddah",Cairo:"Le Caire",Rabat:"Rabat",Algiers:"Alger",Tunis:"Tunis",Dubai:"Dubaï","Abu Dhabi":"Abou Dabi",Doha:"Doha",Kuwait:"Koweït",Manama:"Manama",Muscat:"Mascate",Amman:"Amman",Jerusalem:"Jérusalem",Baghdad:"Bagdad",Istanbul:"Istanbul",London:"Londres",Paris:"Paris","New York":"New York"};
    const name = settings.language === "ar" ? city.name :
      settings.language === "fr" ? (french[city.en] || city.en || city.name) : (city.en || city.name);
    return city.nearby ? tr("nearCity",{city:name}) : name;
  }
  const sameDate = (a,b) => a.join("-") === b.join("-");
  function time(ms) {
    if (ms == null || !Number.isFinite(ms)) return "—";
    return new Intl.DateTimeFormat("en-GB", {timeZone:loc.zone, hour:"2-digit", minute:"2-digit", hourCycle:settings.format==="12"?"h12":"h23"}).format(ms);
  }
  function dateObj(date) { return new Date(Date.UTC(date[0], date[1]-1, date[2], 12)); }
  function calendarLabel(date, options) {
    return new Intl.DateTimeFormat(settings.language, {...options, timeZone:"UTC"}).format(dateObj(date));
  }
  function showDate(date) {
    const greg = calendarLabel(date, {weekday:"long", day:"numeric", month:"long", year:"numeric", calendar:"gregory"});
    let hijri = "";
    try { hijri = calendarLabel(date, {day:"numeric", month:"long", year:"numeric", calendar:"islamic-umalqura"}); } catch {}
    $("dateLabel").textContent = greg + (hijri ? " · " + hijri : "");
  }
  function renderDay(date) {
    cachedTimes = PrayerCalc.calculate(date, loc, settings);
    cachedTomorrow = PrayerCalc.calculate(PrayerCalc.shiftDate(date, 1), loc, settings);
    showDate(date);
    $("locationName").textContent = cityName(loc);
    $("methodLabel").textContent = tr(settings.method);
    $("prayerGrid").replaceChildren();
    for (const key of keys) {
      const card = document.createElement("article");
      card.className = "prayer-card";
      card.dataset.key = key;
      const symbol = document.createElement("span");
      symbol.className = "symbol"; symbol.textContent = icons[key]; symbol.setAttribute("aria-hidden","true");
      const name = document.createElement("span");
      name.className = "prayer-name"; name.textContent = tr(key);
      const t = document.createElement("span");
      t.className = "time"; t.textContent = time(cachedTimes[key]);
      card.append(symbol, name, t);
      $("prayerGrid").append(card);
    }
    const bearing = PrayerCalc.qibla(loc.lat, loc.lon);
    $("qiblaText").textContent = tr("qiblaFrom",{city:cityName(loc),angle:bearing.toFixed(1)});
    $("needle").style.transform = "translate(-50%,-50%) rotate(" + bearing + "deg)";
  }
  function tick() {
    const now = Date.now();
    const date = PrayerCalc.dateParts(now, loc.zone);
    if (date.join("-") !== lastDay) {
      lastDay = date.join("-");
      renderDay(date);
      renderMonth();
      renderAdhkar();
    }
    const upcoming = prayers.map(k => ({key:k, ms:cachedTimes[k]}))
      .filter(x => x.ms !== null && x.ms > now).sort((a,b) => a.ms-b.ms)[0]
      || prayers.map(k => ({key:k, ms:cachedTomorrow[k]}))
        .filter(x => x.ms !== null && x.ms > now).sort((a,b) => a.ms-b.ms)[0];
    document.querySelectorAll(".prayer-card").forEach(c => c.classList.toggle("current", !!upcoming && c.dataset.key===upcoming.key));
    $("nextName").textContent = upcoming ? tr(upcoming.key) : tr("unavailable");
    if (!upcoming) { $("countdown").textContent = "--:--:--"; return; }
    const sec = Math.max(0, Math.ceil((upcoming.ms-now)/1000));
    const pad = n => String(n).padStart(2,"0");
    $("countdown").textContent = pad(Math.floor(sec/3600)) + ":" + pad(Math.floor(sec%3600/60)) + ":" + pad(sec%60);
  }
  function refresh() { lastDay = ""; tick(); }
  const shift = (date,n) => PrayerCalc.shiftDate(date,n);
  const hFormatter = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});
  const hasHijri = hFormatter.resolvedOptions().calendar === "islamic-umalqura";
  function hijriParts(date) {
    const p = hFormatter.formatToParts(dateObj(date));
    return Object.fromEntries(p.filter(x => ["year","month","day"].includes(x.type)).map(x => [x.type,Number(x.value)]));
  }
  function hijriStart(date) { return shift(date,1-hijriParts(date).day); }
  function moveHijri(start, direction) {
    return direction < 0 ? hijriStart(shift(start,-1)) : hijriStart(shift(start,30));
  }
  function renderMonth() {
    const today = PrayerCalc.dateParts(Date.now(), loc.zone);
    let start, days;
    if (calendarMode === "hijri" && hasHijri) {
      start = hijriStart(today);
      for (let i=0;i<Math.abs(monthOffset);i++) start = moveHijri(start,Math.sign(monthOffset));
      const end = moveHijri(start,1);
      days = Math.round((dateObj(end)-dateObj(start))/86400000);
    } else {
      const d = new Date(Date.UTC(today[0],today[1]-1+monthOffset,1));
      start = [d.getUTCFullYear(),d.getUTCMonth()+1,1];
      days = new Date(Date.UTC(start[0],start[1],0)).getUTCDate();
    }
    const cal = calendarMode === "hijri" && hasHijri ? "islamic-umalqura" : "gregory";
    $("monthLabel").textContent = calendarLabel(start, {month:"long",year:"numeric",calendar:cal});
    $("gregorianTab").setAttribute("aria-pressed",String(cal === "gregory"));
    $("hijriTab").setAttribute("aria-pressed",String(cal !== "gregory"));
    $("hijriTab").disabled = !hasHijri;
    $("monthBody").replaceChildren(); monthRows = [];
    const fragment = document.createDocumentFragment();
    for (let day=0; day<days; day++) {
      const date = shift(start,day), times = PrayerCalc.calculate(date, loc, settings);
      const values = keys.map(k => time(times[k]));
      const iso = date[0] + "-" + String(date[1]).padStart(2,"0") + "-" + String(date[2]).padStart(2,"0");
      monthRows.push([iso, ...values]);
      const tr = document.createElement("tr");
      if (sameDate(date,today)) tr.className = "today";
      for (const val of [calendarLabel(date,{day:"numeric",month:"short",calendar:cal}),...values]) {
        const td = document.createElement("td"); td.textContent = val; tr.append(td);
      }
      fragment.append(tr);
    }
    $("monthBody").append(fragment);
  }
  for (const [id,mode] of [["gregorianTab","gregory"],["hijriTab","hijri"]]) {
    $(id).addEventListener("click", () => { calendarMode = mode; monthOffset = 0; renderMonth(); });
  }
  let dhikrProgress = read("salati.adhkarProgress", {});
  const dhikrEntries = () => SalatiAdhkar.filter(entry => !entry.only || entry.only === adhkarMode);
  function ensureDhikrDay() {
    const day = PrayerCalc.dateParts(Date.now(),loc.zone).join("-");
    if (!dhikrProgress || dhikrProgress.day !== day ||
        !dhikrProgress.morning || !dhikrProgress.evening) {
      dhikrProgress = {day, morning:{}, evening:{}};
    }
  }
  function readingCount(entry) {
    const n = Number(dhikrProgress[adhkarMode][entry.key]) || 0;
    return Math.max(0,Math.min(entry.count || 1,Math.floor(n)));
  }
  function updateDhikrSummary() {
    const entries = dhikrEntries();
    const done = entries.filter(e => readingCount(e) >= (e.count || 1)).length;
    $("adhkarProgress").max = entries.length;
    $("adhkarProgress").value = done;
    $("adhkarProgress").setAttribute("aria-label",tr("progressLabel"));
    $("adhkarProgressText").textContent = tr("progressLabel") + " · " + done + " / " + entries.length;
    $("nextDhikr").disabled = done === entries.length;
  }
  function renderAdhkar() {
    ensureDhikrDay();
    const morning = adhkarMode === "morning";
    $("morningTab").setAttribute("aria-pressed",String(morning));
    $("eveningTab").setAttribute("aria-pressed",String(!morning));
    const list = $("adhkarList"); list.replaceChildren();
    for (const [index,entry] of dhikrEntries().entries()) {
      const card = document.createElement("article"); card.className = "dhikr-reading"; card.id = "dhikr-" + entry.key; card.tabIndex = -1;
      const head = document.createElement("div"); head.className = "dhikr-heading";
      const heading = document.createElement("h3");
      heading.textContent = (index+1) + ". " + (entry.key === "periodDua"
        ? tr(morning ? "morningDua" : "eveningDua")
        : entry.title[["ar","fr","en"].indexOf(settings.language)]);
      head.append(heading);
      const state = document.createElement("span"); state.className = "dhikr-state"; head.append(state); card.append(head);
      const body = document.createElement("div"); body.className = "dhikr-body"; body.lang = "ar"; body.dir = "rtl";
      if (entry.verses) {
        const basmala = document.createElement("p"); basmala.className = "basmala"; basmala.textContent = tr("basmala"); body.append(basmala);
        const verses = document.createElement("p"); verses.className = "verse-text";
        const digits = new Intl.NumberFormat("ar");
        verses.textContent = entry.verses.map((v,i) => v + " ﴿" + digits.format(i+1) + "﴾").join(" ");
        body.append(verses);
      } else {
        const text = document.createElement("p"); text.className = "dhikr-text";
        text.textContent = entry.key === "periodDua" ? entry[adhkarMode] : entry.text; body.append(text);
      }
      card.append(body);
      const refs = document.createElement("div"); refs.className = "dhikr-refs";
      const link = document.createElement("a");
      link.href = entry.key === "periodDua" ? (morning?entry.urlMorning:entry.urlEvening) : entry.url;
      link.textContent = entry.key === "periodDua" ? (morning?entry.sourceMorning:entry.sourceEvening) : entry.source;
      link.target = "_blank"; link.rel = "noopener noreferrer"; refs.append(link);
      if (entry.countSource) {
        const evidence = document.createElement("a"); evidence.href = entry.countSource; evidence.target = "_blank";
        evidence.rel = "noopener noreferrer"; evidence.textContent = tr("countEvidence"); refs.append(evidence);
      }
      card.append(refs);
      if (entry.count === null) {
        const note = document.createElement("p"); note.className = "note"; note.textContent = tr("countUnspecified"); card.append(note);
      }
      const controls = document.createElement("div"); controls.className = "counter-controls";
      const count = document.createElement("span"); count.className = "reading-count"; count.dir = "ltr";
      count.hidden = entry.count === null;
      const button = document.createElement("button"); button.className = "primary";
      const reset = document.createElement("button"); reset.className = "secondary"; reset.textContent = tr("reset");
      function updateCard() {
        const n = readingCount(entry), target = entry.count || 1, done = n >= target;
        count.textContent = n + " / " + target;
        state.textContent = done ? tr("complete") : entry.count === null ? tr("readSource") : tr("readCount");
        card.classList.toggle("finished",done);
        button.textContent = tr(done ? "complete" : entry.count === null ? "markRead" : "recordReading");
        button.disabled = done; reset.hidden = n === 0;
      }
      button.addEventListener("click", () => {
        ensureDhikrDay();
        dhikrProgress[adhkarMode][entry.key] = Math.min(entry.count || 1,readingCount(entry)+1);
        save("salati.adhkarProgress",dhikrProgress); updateCard(); updateDhikrSummary();
      });
      reset.addEventListener("click", () => {
        dhikrProgress[adhkarMode][entry.key] = 0;
        save("salati.adhkarProgress",dhikrProgress); updateCard(); updateDhikrSummary();
      });
      updateCard(); controls.append(count,button,reset); card.append(controls); list.append(card);
    }
    updateDhikrSummary();
  }
  $("nextDhikr").addEventListener("click", () => {
    ensureDhikrDay();
    const next = dhikrEntries().find(e => readingCount(e) < (e.count || 1));
    if (next) {
      const card = $("dhikr-" + next.key);
      if (card) { card.scrollIntoView({block:"start",behavior:"smooth"}); card.focus({preventScroll:true}); }
    }
  });
  for (const [id,mode] of [["morningTab","morning"],["eveningTab","evening"]]) {
    $(id).addEventListener("click", () => { adhkarMode = mode; renderAdhkar(); });
  }
  function setLocation(value, automatic = false) {
    if (!validLoc(value)) return;
    loc = value; save("salati.location", loc); monthOffset = 0;
    settings.autoLocation = automatic;
    save("salati.settings",settings);
    $("autoLocationBanner").hidden = true;
    $("locationDialog").close(); refresh();
  }
  $("locationOpen").addEventListener("click", () => {
    $("citySearch").value = ""; $("locationStatus").textContent = "";
    showResults(cities.slice(0,6)); $("locationDialog").showModal();
  });
  function showResults(list) {
    $("cityResults").replaceChildren();
    for (const city of list) {
      const b = document.createElement("button"); b.className = "result";
      b.textContent = cityName(city) + (city.country ? " · " + city.country : "");
      b.addEventListener("click", () => setLocation(city)); $("cityResults").append(b);
    }
  }
  let searchId = 0;
  async function search() {
    const query = $("citySearch").value.trim();
    const id = ++searchId;
    if (!query) { showResults(cities.slice(0,6)); return; }
    const local = cities.filter(c => (c.name+" "+c.en).toLowerCase().includes(query.toLowerCase()));
    showResults(local);
    $("locationStatus").textContent = local.length ? "" : tr("searching");
    try {
      const response = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=8&language=" + settings.language + "&format=json&name=" + encodeURIComponent(query));
      if (!response.ok) throw new Error("search");
      const data = await response.json();
      if (id !== searchId) return;
      const remote = (data.results || []).map(c => ({name:c.name, country:c.country, lat:c.latitude, lon:c.longitude, zone:c.timezone})).filter(validLoc);
      const combined = [...local];
      for (const c of remote) if (!combined.some(x => Math.abs(x.lat-c.lat)<0.05 && Math.abs(x.lon-c.lon)<0.05)) combined.push(c);
      showResults(combined);
      $("locationStatus").textContent = combined.length ? "" : tr("noCity");
    } catch {
      if (id === searchId) $("locationStatus").textContent = local.length ? "" : tr("searchError");
    }
  }
  $("searchButton").addEventListener("click", search);
  $("citySearch").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); search(); } });
  function locate(fromBanner = false) {
    const status = $("locationStatus");
    if (!navigator.geolocation) { status.textContent = tr("geoError"); return; }
    status.textContent = tr("locating");
    $("autoLocationBanner").hidden = true;
    navigator.geolocation.getCurrentPosition(pos => {
      const {latitude:lat, longitude:lon} = pos.coords;
      const near = cities.map(c => ({city:c, distance:Math.hypot(c.lat-lat,(c.lon-lon)*Math.cos(lat*Math.PI/180))}))
        .sort((a,b) => a.distance-b.distance)[0];
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // Use a nearby bundled city name while retaining the GPS coordinates.
      const matched = near && near.distance < 0.25;
      const place = matched ? near.city : {name:tr("currentLocation"),current:true,lat,lon,zone};
      setLocation({...place,nearby:!!matched && near.distance > 0.05,lat,lon,zone:matched ? near.city.zone : zone}, true);
    }, () => {
      status.textContent = tr("geoError");
      if (fromBanner) $("autoLocationBanner").hidden = false;
    }, {timeout:12000, maximumAge:300000});
  }
  $("geoButton").addEventListener("click", () => locate());
  $("autoLocationButton").addEventListener("click", () => locate(true));
  $("dismissLocation").addEventListener("click", () => {
    $("autoLocationBanner").hidden = true; save("salati.locationPromptDismissed",true);
  });
  async function autoLocate() {
    if (!settings.autoLocation || !navigator.geolocation || !window.isSecureContext) return;
    try {
      const permission = await navigator.permissions.query({name:"geolocation"});
      if (permission.state === "granted") { locate(); return; }
      if (permission.state === "denied") return;
    } catch {}
    $("autoLocationBanner").hidden = !!read("salati.locationPromptDismissed",false);
  }
  for (const [key, method] of Object.entries(PrayerCalc.methods)) {
    const option = document.createElement("option"); option.value = key; option.textContent = tr(key); $("method").append(option);
  }
  $("settingsOpen").addEventListener("click", () => {
    for (const k of Object.keys(defaults)) {
      if (k === "autoLocation") $(k).checked = settings[k] !== false;
      else $(k).value = settings[k];
    }
    $("settingsDialog").showModal();
  });
  $("saveSettings").addEventListener("click", () => {
    const wasAuto = settings.autoLocation;
    for (const k of Object.keys(defaults)) settings[k] = k === "autoLocation" ? $(k).checked : $(k).value;
    save("salati.settings",settings); $("settingsDialog").close();
    translateUI(); renderAdhkar(); refresh();
    $("autoLocationBanner").hidden = true;
    if (!wasAuto && settings.autoLocation) autoLocate();
  });
  $("prevMonth").addEventListener("click", () => { monthOffset--; renderMonth(); });
  $("nextMonth").addEventListener("click", () => { monthOffset++; renderMonth(); });
  $("exportCsv").addEventListener("click", () => {
    const rows = [[tr("date"), ...keys.map(k => tr(k))], ...monthRows];
    const csv = "\ufeff" + rows.map(row => row.map(v => '"' + String(v).replaceAll('"','""') + '"').join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8"}));
    const a = document.createElement("a"); a.href = url; a.download = "salati4now-" + monthRows[0][0].slice(0,7) + ".csv"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.querySelectorAll(".navlink").forEach(link => link.addEventListener("click", () => {
    document.querySelectorAll(".navlink").forEach(l => l.classList.toggle("active",l===link));
  }));
  $("themeToggle").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark"; save("salati.theme",theme); applyTheme();
  });
  translateUI();
  renderAdhkar();
  refresh();
  autoLocate();
  setInterval(tick, 1000);
})();
