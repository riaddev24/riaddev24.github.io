(() => {
  const slug = location.pathname.split("/").pop().replace(/\.html$/, "");
  const city = SalatiCities.find(c => c.slug === slug);
  if (!city) return;
  const select = document.getElementById("cityMethod");
  const times = document.getElementById("cityTimes");
  const labels = {fajr:"الفجر",sunrise:"الشروق",dhuhr:"الظهر",asr:"العصر",maghrib:"المغرب",isha:"العشاء"};
  for (const [key, method] of Object.entries(PrayerCalc.methods)) {
    const option = document.createElement("option");
    option.value = key; option.textContent = method.name; select.append(option);
  }
  select.value = ({riyadh:"makkah",makkah:"makkah",cairo:"egypt",algiers:"mwl",rabat:"mwl",tunis:"mwl",paris:"mwl",london:"mwl"})[slug] || "mwl";
  const clock = new Intl.DateTimeFormat("en-GB",{timeZone:city.zone,hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  const dateFormat = new Intl.DateTimeFormat("ar",{timeZone:city.zone,weekday:"long",day:"numeric",month:"long",year:"numeric"});
  function render() {
    const now = Date.now();
    const date = PrayerCalc.dateParts(now,city.zone);
    document.getElementById("cityDate").textContent = dateFormat.format(now) + " · التوقيت المحلي";
    const values = PrayerCalc.calculate(date,city,{method:select.value,madhab:"1",highLat:"angle"});
    times.replaceChildren();
    for (const [key,label] of Object.entries(labels)) {
      const card = document.createElement("article");
      card.className = "prayer-card";
      const name = document.createElement("strong"); name.textContent = label;
      const value = document.createElement("span"); value.className = "time"; value.dir = "ltr";
      value.textContent = values[key] == null ? "—" : clock.format(values[key]);
      card.append(name,value); times.append(card);
    }
  }
  select.addEventListener("change",render);
  render(); setInterval(render,60000);
})();
