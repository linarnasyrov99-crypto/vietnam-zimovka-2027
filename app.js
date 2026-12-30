const USD_RATE = 83;

const RESORTS = {
  phuquoc: {
    name: "Фукуок",
    code: "pqc",
    weather: "+30…+32°C · вода +27°C · сухо",
    nightPrice: { comfort: 4200, hotel4: 8300 },
    foodDay: { normal: 3200, plus: 4600 },
    grabDay: 1400,
  },
  nhatrang: {
    name: "Нячанг",
    code: "cxr",
    weather: "+26…+28°C · вода +24°C · сухо после 15 янв",
    nightPrice: { comfort: 2500, hotel4: 4800 },
    foodDay: { normal: 2500, plus: 3600 },
    grabDay: 1100,
  },
  danang: {
    name: "Дананг",
    code: "dad",
    weather: "+23…+25°C · вода +22°C · дожди, не пляж",
    nightPrice: { comfort: 2500, hotel4: 4500 },
    foodDay: { normal: 2400, plus: 3500 },
    grabDay: 1050,
  },
  krabi: {
    name: "Краби",
    code: "kbv",
    weather: "+30…+32°C · вода +28°C · сухой высокий сезон (Таиланд)",
    nightPrice: { comfort: 4800, hotel4: 9500 },
    foodDay: { normal: 3400, plus: 5000 },
    grabDay: 1500,
  }
};

const DISTRICTS = [
  {
    resort: "phuquoc",
    resortName: "Фукуок",
    name: "Ong Lang (Онг Ланг)",
    price: "4 200 – 7 500 ₽/ночь",
    badges: ["Тишина для созвонов", "Чистый пляж", "Wi-Fi 50–100 Мбит"],
    desc: "Лучший район Фукуока для спокойной удалённой работы (deep work). Зелёный, европейский вайб, уютные бунгало и хомстеи с бассейном, мало туристической суеты.",
    places: "Ориентиры: Ong Lang Village, Mango Bay, Camia Resort, тихие апарты у пляжа.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ong+Lang+Beach+Phu+Quoc",
    bookUrl: "https://ostrovok.ru/hotel/vietnam/phu_quoc/"
  },
  {
    resort: "phuquoc",
    resortName: "Фукуок",
    name: "Duong Dong / Long Beach (север)",
    price: "3 500 – 6 500 ₽/ночь",
    badges: ["Кофейни и инфраструктура", "Быстрый Grab", "Рядом магазины"],
    desc: "Столица острова и начало пляжа Лонг Бич. Здесь больше всего кафе с нормальными столами и розетками, супермаркетов и аптек. Выбирайте 2-ю линию в переулках, чтобы не слышать трассу.",
    places: "Ориентиры: The Palmy, Sunset Beach, апарт-отели вдоль ул. Tran Hung Dao.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Duong+Dong+Phu+Quoc",
    bookUrl: "https://ostrovok.ru/hotel/vietnam/phu_quoc/"
  },
  {
    resort: "nhatrang",
    resortName: "Нячанг",
    name: "Центр · ЖК у моря (2-я линия)",
    price: "2 500 – 5 000 ₽/ночь",
    badges: ["Оптика 100+ Мбит", "Всё пешком", "Кондо с кухней"],
    desc: "Золотой стандарт для работы в Нячанге: современные высотки с бассейнами, полноценным столом и панорамным видом. Главное — избегать номеров окнами прямо на бары ул. Biet Thu.",
    places: "Ориентиры: Panorama Nha Trang, Gold Coast, Ariyana SmartCondotel, Virgo.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Panorama+Nha+Trang",
    bookUrl: "https://ostrovok.ru/hotel/vietnam/nha_trang/"
  },
  {
    resort: "nhatrang",
    resortName: "Нячанг",
    name: "Север · Хон Чонг (Hon Chong)",
    price: "2 000 – 3 800 ₽/ночь",
    badges: ["Тише и дешевле", "Меньше волн", "Много русскоязычных"],
    desc: "Спокойный жилой район в 10 минутах на Grab от центра. Чистый пляж, доступные свежие апартаменты в высотках у моря, тихие вечера — отлично для стабильного рабочего графика.",
    places: "Ориентиры: Muong Thanh Vien Trieu, Scenia Bay Residence.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Hon+Chong+Nha+Trang",
    bookUrl: "https://ostrovok.ru/hotel/vietnam/nha_trang/"
  },
  {
    resort: "danang",
    resortName: "Дананг",
    name: "My An / An Thuong (тихие улицы)",
    price: "2 300 – 4 500 ₽/ночь",
    badges: ["Топ коворкингов", "Оптика везде", "Лучшие кофейни"],
    desc: "Главный хаб удалёнщиков Вьетнама. На каждом углу спешелти-кофейни с быстрым Wi-Fi, современные студии с рабочим местом. В январе не для купания, но для продуктивной работы — топ.",
    places: "Ориентиры: кварталы рядом с My Khe Beach, Enouvo Space, DNC coworking.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=An+Thuong+Da+Nang",
    bookUrl: "https://ostrovok.ru/hotel/vietnam/da_nang/"
  },
  {
    resort: "danang",
    resortName: "Дананг",
    name: "Son Tra (Сонтра)",
    price: "2 000 – 4 000 ₽/ночь",
    badges: ["Максимум тишины", "Виды на полуостров", "Новые отели"],
    desc: "Спокойный район у подножия полуострова Сонтра. Меньше шума и трафика, чем в An Thuong, новые бутик-отели и апарты с панорамными окнами.",
    places: "Ориентиры: Sala Danang Beach, HAIAN Beach, студии у набережной Vo Nguyen Giap.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Son+Tra+Da+Nang",
    bookUrl: "https://ostrovok.ru/hotel/vietnam/da_nang/"
  },
  {
    resort: "krabi",
    resortName: "Краби",
    name: "Ao Nang · тихие сои (2–3 линия)",
    price: "4 500 – 8 500 ₽/ночь",
    badges: ["Кофейни и лодки на острова", "Оптика 100+ Мбит", "Всё рядом"],
    desc: "Главный центр Краби: удобные кафе, магазины 7-Eleven, прямой старт на лонгтейлах к Railay и островам. Селитесь в тихих переулках чуть выше главной дороги — тишина для созвонов и нормальные столы.",
    places: "Ориентиры: Ao Nang Soi 8 / Soi 11, Panan Krabi, Sea Seeker, тихие апарты и виллы.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ao+Nang+Krabi",
    bookUrl: "https://ostrovok.ru/hotel/thailand/ao_nang/"
  },
  {
    resort: "krabi",
    resortName: "Краби",
    name: "Klong Muang (Клонг Муанг)",
    price: "5 000 – 10 000 ₽/ночь",
    badges: ["Спокойный пляж", "Тишина для deep work", "Виды на скалы"],
    desc: "Зелёный, нетусовочный берег в 15–20 минутах от Ао Нанга. Идеален для спокойного рабочего ритма 6 ч/день без шума баров, чистый пляж и красивые закаты.",
    places: "Ориентиры: Klong Muang Beach, Beyond Krabi, Nakamanda, тихие бунгало с бассейном.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Klong+Muang+Beach+Krabi",
    bookUrl: "https://ostrovok.ru/hotel/thailand/krabi/"
  }
];

const CHECKLIST_DATA = [
  { id: "pass", text: "Загранпаспорта действуют минимум 6 месяцев на дату въезда (безвиз РФ — 45 дней)" },
  { id: "dates", text: "Проверить вылет 5 января и обратный билет с Фукуока на 27 января" },
  { id: "wifi", text: "Уточнить у хоста/отеля наличие письменного стола и замер Speedtest (от 50 Мбит/с)" },
  { id: "esim", text: "Оформить 2 eSIM Viettel как резервный интернет для рабочих созвонов" },
  { id: "cash", text: "Взять наличные доллары нового образца (синие купюры $100 без печатей и надрывов)" },
  { id: "ins", text: "Оформить медстраховку на двоих (если планируешь байк — нужна опция + МВУ категории А)" },
  { id: "grab", text: "Установить Grab и заранее привязать карту или подготовить наличные донги в аэропорту" }
];

const state = {
  resort: "phuquoc", // phuquoc | nhatrang | danang
  transfer: "car",   // car | plane
  overnight: false,  // +5 000 ₽ ночёвка перед вылетом из другого города
  days: 18,
  housing: "comfort",// comfort | hotel4
  food: "normal",    // normal | plus
  transport: "grab", // grab | bike
  districtFilter: "all"
};

let LIVE_PRICES = null;

function fmtDateRu(iso) {
  if (!iso) return "";
  const [, m, d] = iso.split("-");
  const months = ["", "янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  return `${Number(d)} ${months[Number(m)] || m}`;
}

function returnFlight() {
  const flights = LIVE_PRICES?.highlights || [];
  return flights.find(h=>h.city==="phuquoc" && h.resort==="ekb" && h.one_way &&
    h.depart_date==="2027-01-27" && Number.isFinite(h.price) && h.price>0);
}

function fmt(num) {
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function calculate(s) {
  const resort = RESORTS[s.resort];
  const days=s.days;
  const workDays=Math.round(days*4/7);
  const freeDays=days-workDays;
  const roadCost=(s.transfer==="car"?7000+300*days:18000)+(s.overnight?5000:0);
  const out=125000;
  const back=returnFlight()?.price*2 || 81000;
  const flightsTotal=out+back;
  const housingTotal=resort.nightPrice[s.housing]*days;
  const foodDay=resort.foodDay[s.food];
  const foodTotal=foodDay*days;
  const moveTotal=(s.transport==="bike"?650:resort.grabDay)*days+3500;
  const tripsTotal=freeDays*3500;
  const workAndSafety=8000+2500+workDays*500;
  const grandTotal=flightsTotal+housingTotal+roadCost+foodTotal+moveTotal+tripsTotal+workAndSafety;
  return {days,workDays,freeDays,roadCost,out,back,flightsTotal,housingTotal,foodTotal,foodDay,
    moveTotal,tripsTotal,workAndSafety,grandTotal,perDay:Math.round(grandTotal/days)};
}

function renderCalculator() {
  const resort=RESORTS[state.resort];
  const calc=calculate(state);
  document.getElementById("resort-weather-hint").textContent=resort.weather;
  document.getElementById("transfer-hint").textContent=state.transfer==="car"?"Бензин + парковка в аэропорту":"Уфа ↔ Екб на двоих";
  document.getElementById("days-slider").value=state.days;
  document.getElementById("days-value").textContent=state.days+" дней";
  document.getElementById("work-split-label").textContent = `${calc.workDays} раб. / ${calc.freeDays} вых.`;

  document.getElementById("housing-hint").textContent = state.housing === "comfort"
    ? `~${fmt(resort.nightPrice.comfort)} ₽/ночь`
    : `~${fmt(resort.nightPrice.hotel4)} ₽/ночь`;
  document.getElementById("food-hint").textContent = `~${fmt(calc.foodDay)} ₽/день на двоих`;
  document.getElementById("transport-hint").textContent = state.transport === "grab"
    ? "Безопасно, не нужны права кат. А"
    : "Нужны МВУ с категорией А для страховки";

  // Sync segmented active states
  document.querySelectorAll(".segmented").forEach((group) => {
    const key = group.dataset.control;
    group.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.value === state[key]);
    });
  });

  // Summary header
  document.getElementById("summary-kicker").textContent = resort.name+" · на двоих · "+calc.days+" дн.";
  document.getElementById("total-rub").textContent = `${fmt(calc.grandTotal)} ₽`;
  document.getElementById("total-usd").textContent = `≈ $${fmt(Math.round(calc.grandTotal / USD_RATE))} · ${fmt(calc.perDay)} ₽/день на двоих`;

  // Mobile sticky bar
  document.getElementById("mobile-sticky-label").textContent = `${resort.name} · ${calc.days} дн. · на двоих`;
  document.getElementById("mobile-sticky-total").textContent = `${fmt(calc.grandTotal)} ₽`;

  // Delta banner
  const banner = document.getElementById("delta-banner");
  banner.className="delta-banner info";
  banner.textContent="Билет туда включён в бюджет. Осталось заложить "+fmt(calc.grandTotal-calc.out)+" ₽. Внутренние перелёты между курортами не учтены.";
  const segments = [
        { label: "Перелёт + дорога", val: calc.flightsTotal + calc.roadCost, color: "#0E4D45" },
        { label: "Жильё", val: calc.housingTotal, color: "#2D8A68" },
        { label: "Питание", val: calc.foodTotal, color: "#D96B27" },
        { label: "Экскурсии", val: calc.tripsTotal, color: "#1B7A8A" },
        { label: "Транспорт и работа", val: calc.moveTotal + calc.workAndSafety, color: "#8C9B95" }
      ];

  const barEl = document.getElementById("stacked-bar");
  const legendEl = document.getElementById("bar-legend");
  barEl.innerHTML = segments.map((seg) => {
    const pct = Math.max(2, (seg.val / calc.grandTotal) * 100);
    return `<div class="bar-seg" style="width:${pct.toFixed(1)}%;background:${seg.color}" title="${seg.label}: ${fmt(seg.val)} ₽"></div>`;
  }).join("");

  legendEl.innerHTML = segments.map((seg) => {
    const pct = Math.round((seg.val / calc.grandTotal) * 100);
    return `<span class="legend-item"><span class="legend-dot" style="background:${seg.color}"></span>${seg.label} (${pct}%)</span>`;
  }).join("");

  // Breakdown rows
  const roadSub=(state.transfer==="car"?"Авто Уфа ↔ Екб + парковка на "+calc.days+" дн.":"Перелёт Уфа ↔ Екб на двоих")+(state.overnight?" + ночёвка":"");
  const bestFlight=returnFlight();
  const rows=[
    {label:"Билет туда куплен: прямой Екб → Нячанг",sub:"5 янв, багаж · на двоих",val:calc.out},
    {label:"Обратно Фукуок → Екб",sub:"27 янв · "+(bestFlight?"Aviasales, на двоих":"ориентир на двоих"),val:calc.back},
    {label:"Жильё · ориентир ("+calc.days+" ночей)",sub:(state.housing==="comfort"?"Апарты / 3*":"Отель 4*")+" · "+fmt(resort.nightPrice[state.housing])+" ₽/ночь",val:calc.housingTotal}
  ];
  rows.push(
    { label: "Дорога до аэропорта", sub: roadSub, val: calc.roadCost },
    { label: "Питание на двоих", sub: `${calc.days} дн. × ${fmt(calc.foodDay)} ₽`, val: calc.foodTotal },
    { label: "Передвижение на месте", sub: state.transport === "grab" ? "Такси Grab + трансферы" : "Аренда байка + бензин", val: calc.moveTotal },
    { label: `Экскурсии и поездки (${calc.freeDays} вых.)`, sub: "3 свободных дня в неделю на двоих", val: calc.tripsTotal },
    {
      label: `Работа и связь (${calc.workDays} раб. дн.)`,
      sub: "Страховка (×2) + 2 eSIM Viettel + кофейни",
      val: calc.workAndSafety
    }
  );

  document.getElementById("breakdown-list").innerHTML = rows.map((r) => `
    <div class="breakdown-row">
      <div class="breakdown-label">
        ${r.label}
        <span class="breakdown-sub">${r.sub}</span>
      </div>
      <div class="breakdown-val">${fmt(r.val)} ₽</div>
    </div>
  `).join("");

  // Dynamic CTA link
  const linkBtn = document.getElementById("dynamic-flight-link");
  linkBtn.href=bestFlight?.url || "https://www.aviasales.ru/search/PQC2701SVX2";
  linkBtn.textContent="Фукуок → Екб · 27 января →";
}

function renderDistricts() {

  const container = document.getElementById("districts-grid");
  const filtered = state.districtFilter === "all"
    ? DISTRICTS
    : DISTRICTS.filter((d) => d.resort === state.districtFilter);

  container.innerHTML = filtered.map((d) => `
    <article class="district-card">
      <div class="district-top">
        <div>
          <span class="district-resort-tag">${d.resortName}</span>
          <h3>${d.name}</h3>
        </div>
        <span class="district-price">${d.price}</span>
      </div>
      <div class="district-metrics">
        ${d.badges.map((b) => `<span class="mini-badge">${b}</span>`).join("")}
      </div>
      <p class="district-desc">${d.desc}</p>
      <div class="district-places">${d.places}</div>
      <div class="district-links">
        <a class="small-link" href="${d.mapUrl}" target="_blank" rel="noopener noreferrer">На карте ↗</a>
        <a class="small-link" href="${d.bookUrl}" target="_blank" rel="noopener noreferrer">Смотреть жильё ↗</a>
      </div>
    </article>
  `).join("");
}

function renderChecklist() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem("vn_winter_checklist") || "{}");
  } catch (_) {}

  const container = document.getElementById("checklist-items");
  container.innerHTML = CHECKLIST_DATA.map((item) => {
    const checked = Boolean(saved[item.id]);
    return `
      <label class="check-row ${checked ? "done" : ""}">
        <input type="checkbox" data-check-id="${item.id}" ${checked ? "checked" : ""} />
        <span>${item.text}</span>
      </label>
    `;
  }).join("");

  const updateProgress = () => {
    const doneCount = Object.values(saved).filter(Boolean).length;
    document.getElementById("checklist-progress").textContent = `${doneCount} / ${CHECKLIST_DATA.length}`;
  };
  updateProgress();

  container.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", () => {
      saved[cb.dataset.checkId] = cb.checked;
      cb.closest(".check-row").classList.toggle("done", cb.checked);
      try {
        localStorage.setItem("vn_winter_checklist", JSON.stringify(saved));
      } catch (_) {}
      updateProgress();
    });
  });
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  const stickyBar = document.getElementById("mobile-sticky-bar");
  stickyBar.style.display = tabName === "calc" ? "" : "none";
  if (tabName === "chat" || ["#chat","#districts"].includes(location.hash)) {
    history.replaceState(null, "", tabName === "chat" ? "#chat" : location.pathname + location.search);
  }
  if (tabName === "chat") loadChat();
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function initEvents() {
  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Segmented controls
  document.querySelectorAll(".segmented").forEach((group) => {
    const key = group.dataset.control;
    group.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state[key] = btn.dataset.value;
        renderCalculator();
      });
    });
  });

  // Slider
  document.getElementById("days-slider").addEventListener("input", (e) => {
    state.days = Number(e.target.value);
    renderCalculator();
  });

  // Overnight checkbox
  const overnightCb = document.getElementById("overnight-checkbox");
  if (overnightCb) {
    overnightCb.addEventListener("change", (e) => {
      state.overnight = e.target.checked;
      renderCalculator();
    });
  }

  document.getElementById("goto-districts-btn").addEventListener("click", () => {
    state.districtFilter=state.resort;
    switchTab("chat");
    document.querySelector('#chat-filter button[value="'+state.resort+'"]')?.click();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Mobile sticky jump
  document.getElementById("mobile-jump-btn").addEventListener("click", () => {
    document.getElementById("summary-anchor").scrollIntoView({ behavior: "smooth" });
  });

  // Copy summary
  document.getElementById("copy-summary-btn").addEventListener("click", () => {
    const resort = RESORTS[state.resort];
    const calc = calculate(state);
    const text = [
      `Зимовка · ${resort.name} · ${calc.days} дней на двоих`,
      `Итого ${fmt(calc.grandTotal)} ₽`,
      `- Куплен Екб → Нячанг 5 января с багажом · ${fmt(calc.out)} ₽`,
      `- Фукуок → Екб 27 января · ${fmt(calc.back)} ₽${returnFlight()?"":" (ориентир)"}`,
      `- Жильё · ${fmt(calc.housingTotal)} ₽`,
      `- Дорога до аэропорта: ${fmt(calc.roadCost)} ₽`,
      `- Питание: ${fmt(calc.foodTotal)} ₽`,
      `- Передвижение: ${fmt(calc.moveTotal)} ₽`,
      `- Экскурсии (${calc.freeDays} вых.): ${fmt(calc.tripsTotal)} ₽`,
      `- Работа/связь/страховка: ${fmt(calc.workAndSafety)} ₽`
    ].join("\n");

    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast("Расчёт скопирован!");
      } catch (_) {
        showToast("Не удалось скопировать");
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("Расчёт скопирован!")).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  });
}

function renderLiveDeals() {
  const card = document.getElementById("live-deals-card");
  const grid = document.getElementById("live-deals-grid");
  const upd = document.getElementById("live-deals-updated");
  if (!card || !grid || !LIVE_PRICES || !Array.isArray(LIVE_PRICES.highlights) || LIVE_PRICES.highlights.length === 0) {
    return;
  }
  card.classList.remove("hidden");
  if (upd) upd.textContent = LIVE_PRICES.updated_label || "Обновлено";

  const routes=LIVE_PRICES.highlights.filter(h=>h.city==="phuquoc" && h.one_way && ["ekb","ufa"].includes(h.resort));
  const exact=routes.filter(h=>h.depart_date==="2027-01-27");
  card.querySelector("h3").textContent=exact.length ? "Обратные билеты · 27 января" : "Обратные билеты · другие даты";
  if (!exact.length) document.getElementById("live-deals-sub").textContent="На 27 января свежих цен нет. В смете заложено 81 000 ₽ на двоих.";
  grid.innerHTML = (exact.length ? exact : routes).map((h) => {
    const chLabel = h.changes === 0 ? "Прямой рейс" : `${h.changes} перес.`;
    const directCls = h.changes === 0 ? "is-direct" : "";
    const routeTitle = h.open_jaw
      ? `${h.city_name} → ${h.resort_name} → ${h.return_city_name}`
      : `${h.city_name} → ${h.resort_name}`;
    const priceHtml = h.one_way
      ? `${fmt(h.price)} ₽ <small>/ чел в одну сторону (${fmt(h.price * 2)} ₽ за двоих)</small>`
      : `${fmt(h.price * 2)} ₽ <small>за двоих (${fmt(h.price)} ₽/чел)</small>`;
    const metaHtml = h.one_way
      ? `Вылет ${fmtDateRu(h.depart_date)} · ${chLabel} ↗`
      : `${fmtDateRu(h.depart_date)} – ${fmtDateRu(h.return_date)} · ${h.nights} н. · ${chLabel} ↗`;
    return `
      <a class="deal-item ${directCls}" href="${h.url}" target="_blank" rel="noopener noreferrer">
        <div class="deal-top">
          <span class="deal-route">${routeTitle}</span>
          <span class="deal-tag ${directCls}">${h.tag}</span>
        </div>
        <div class="deal-price">${priceHtml}</div>
        <div class="deal-meta">${metaHtml}</div>
      </a>
    `;
  }).join("");
}

async function loadLivePrices() {
  const badge = document.getElementById("live-prices-badge");
  try {
    const resp = await fetch(`./prices.json?t=${Date.now()}`, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (!Array.isArray(data.highlights)) throw new Error("Нет цен");
    LIVE_PRICES = data;
    if (badge) {
      badge.textContent = `Живые цены: ${data.updated_label || "обновлено"}`;
      badge.classList.add("loaded");
    }
    renderCalculator();

    renderLiveDeals();
  } catch (_) {
    if (badge) {
      badge.textContent = "Базовые оценки цен";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initEvents();
  renderCalculator();

  renderDistricts();
  renderChecklist();
  loadLivePrices();
});

function followChatHash() {
  if (["#chat","#districts"].includes(location.hash)) switchTab("chat");
  else if (document.querySelector("#tab-chat.active")) switchTab("calc");
}
window.addEventListener("hashchange", followChatHash);
document.addEventListener("DOMContentLoaded", followChatHash);

async function loadChat() {
  const filter = document.querySelector("#chat-filter");
  if (filter.dataset.started) return;
  filter.dataset.started = "1";
  const summary = document.querySelector("#chat-summary");
  try {
    const response = await fetch("./chat-options.json", {cache: "no-store"});
    if (!response.ok) throw Error();
    const data = await response.json();
    document.querySelector("#chat-date").textContent = "Обновлено " + data.updated_date.split("-").reverse().join(".");
    summary.textContent = data.summary;
    const result = document.querySelector("#chat-results");
    const add = (parent, tag, value) => {
      const node = document.createElement(tag);
      if (value != null) node.textContent = Array.isArray(value) ? value.join(" · ") : value;
      parent.append(node);
      return node;
    };
    const rub = amount => amount.toLocaleString("ru-RU") + " ₽";
    const sort = document.querySelector("#chat-sort");
    let selected = "";
    const archive=document.getElementById("show-archive");
    archive.onchange=()=>show(selected);
    sort.onchange = () => show(selected);
    function rate(parent,o) {
      const box = add(parent,"div");
      box.className = "chat-rate";
      if (o.booked) {
        add(box,"strong","6 ночей");
        return;
      }
      if (o.archived) {
        add(box,"small","Архив · цены не обновляются");
        return;
      }
      if (o.price_nightly_family_rub) {
        add(box,"strong",rub(o.price_nightly_family_rub));
        add(box,"span"," / сутки с семьи");
        add(box,"div",rub(o.price_nightly_total_rub)+" / сутки на всех");
        if (o.status === "Другие даты") add(box,"b","Только "+o.dates);
        else if (o.status !== "Доступно") add(box,"b","Последняя цена · "+o.status);
      } else {
        add(box,"b",o.status);
      }
      add(box,"small",o.price_source+" · "+o.price_checked.split("-").reverse().slice(0,2).join("."));
    }
    function badges(parent,o) {
      const group = add(parent,"div");
      group.className = "chat-badges";
      if (o.booked) add(group,"span",o.status).className="booking-badge";
      if (o.archived) add(group,"span","Архив");
      if (o.housing_type) add(group,"span",o.housing_type).className="housing-type";
      const badge = add(group,"span",o.safety_badge);
      badge.className = "risk-" + o.safety_status;
      add(group,"span",o.windows_badge);
      if (o.kind==="hotel" && !o.booked && !o.archived) {
        const rooms=add(group,"span",o.three_rooms_available===true ?
          (o.rooms_availability_note?.includes("Комбинация") ? "3 номера · комбо" : "3 номера доступны") :
          o.three_rooms_available===false ? "Нет 3 номеров на даты" : "3 номера не подтверждены");
        rooms.className = o.three_rooms_available===true ? "risk-safe" : "risk-caution";
      }
    }
    function total(o) {
      if (o.archived) return "—";
      return o.price_total_rub ? "За "+o.nights+" ночей на всех "+rub(o.price_total_rub)+
        " · с семьи "+rub(o.price_per_family_rub) : o.price_note;
    }
    function show(city) {
      selected = city;
      state.districtFilter=city || "all";
      renderDistricts();
      sort.hidden=city==="krabi";
      showWeather("chat-weather",city);
      for (const btn of filter.children) btn.setAttribute("aria-pressed", btn.value === city);
      result.replaceChildren();
      document.getElementById("archive-control").hidden=city!=="nhatrang";
      const items = data.options.filter(o => (!city || o.city === city) &&
        (!o.archived || (city==="nhatrang" && archive.checked)));
      items.sort((a,b) => Number(!!a.archived)-Number(!!b.archived) || Number(b.status==="Доступно")-Number(a.status==="Доступно") ||
        (sort.value==="top" && (Number(a.safety_status==="danger")-Number(b.safety_status==="danger") ||
          Number(b.is_top_pick)-Number(a.is_top_pick) ||
          Number(!!(b.has_balcony && b.has_panoramic_windows))-Number(!!(a.has_balcony && a.has_panoramic_windows)))) ||
        (a.price_nightly_family_rub || Infinity)-(b.price_nightly_family_rub || Infinity));
      if (!items.length) return add(result, "p", "Вариантов из чата пока нет. Ниже — районы и ссылки на жильё.");
      const table = add(result, "table");
      const labels = ["Жильё", "В сутки", "Итого", "Рынки и магазины", "Главный плюс", "Фото"];
      const header = table.createTHead().insertRow();
      labels.forEach(label => add(header, "th", label));
      const body = table.createTBody();
      const cards = add(result, "div");
      cards.className = "chat-cards";
      for (const o of items) {
        const card = add(cards, "article");
        const row = body.insertRow();
        const button = add(row.insertCell(), "button", o.name);
        button.onclick = () => card.scrollIntoView({block: "start"});
        add(button.parentElement,"small",o.city_name+" · "+o.dates);
        badges(button.parentElement,o);
        rate(row.insertCell(),o);
        [total(o),o.markets_nearby,o.pros[0]].forEach((value,i) => {
          const cell = row.insertCell();
          cell.dataset.label = labels[i+2];
          cell.textContent = value;
        });
        const photoCell = row.insertCell();
        const pictures = o.photos || [];
        if (pictures.length) {
          const strip = add(photoCell,"div");
          strip.className="photo-strip";
          pictures.forEach((photo,i)=>{
            const thumb=add(strip,"button");
            thumb.type="button";
            thumb.title=o.name+" · "+photo.label;
            thumb.setAttribute("aria-label",thumb.title);
            const img=add(thumb,"img");
            img.loading="lazy";
            img.alt="";
            img.src=photo.src;
            add(thumb,"span",photo.label);
            thumb.onclick=()=>openGallery(o,i);
          });
        } else add(photoCell,"small","Фото пока нет");
        if (o.is_top_pick && o.status==="Доступно") add(card, "mark", "★ Лучший выбор");
        add(card, "small", o.city_name + " · " + o.dates);
        add(card, "h3", o.name);
        rate(card,o);
        if (!o.archived && o.price_total_rub) add(card,"strong",total(o));
        if (!o.archived) add(card, "p", o.price_note);
        badges(card,o);
        if (!o.archived && o.rooms_availability_note) add(card,"p",o.rooms_availability_note);
        const box = add(card,"section");
        box.className = "chat-audit";
        add(box,"h4","Номера и окна");
        add(box,"p",o.rooms_overview);
        add(box,"h4","Отзывы и безопасность (сейф)");
        add(box,"p",o.reviews_summary);
        add(box,"p",o.safety_note).className = "risk-"+o.safety_status;
        if (o.review_checked) add(box,"small","Отзывы проверены "+o.review_checked.split("-").reverse().join("."));
        const refs = add(box,"div");
        for (const url of o.review_sources || []) {
          if (!/^https:\/\//.test(url)) continue;
          const link = add(refs,"a",new URL(url).hostname.replace(/^www\./,""));
          Object.assign(link,{href:url,target:"_blank",rel:"noopener noreferrer"});
        }
        const dl = add(card, "dl");
        for (const [label, value] of Object.entries({
          Статус:o.archived?"Архив":o.status, Рейтинг:o.rating || "Нет данных", Район:o.location_summary,
          Пляж:o.distance_beach, Аэропорт:o.distance_airport, Центр:o.distance_center,
          Покупки:o.markets_nearby, Досуг:o.attractions_nearby, Удобства:o.amenities,
          Плюсы:o.pros, Минусы:o.cons
        })) {
          add(dl, "dt", label);
          add(dl, "dd", value);
        }
        add(card, "p", o.verdict);
        const links = add(card, "footer");
        for (const [label,url] of [["Цена на "+o.price_source,o.archived?null:o.price_url],["Карта",o.map_url],["Исходная ссылка",o.source_url]]) {
          if (!/^https:\/\//.test(url)) continue;
          const link = add(links, "a", label);
          Object.assign(link,{href:url,target:"_blank",rel:"noopener noreferrer"});
        }
      }
    }
    for (const [city,label] of [["","Все"],["nhatrang","Нячанг"],["phuquoc","Фукуок"],["danang","Дананг"],["krabi","Краби"]]) {
      const btn = add(filter,"button",label);
      btn.value = city;
      btn.onclick = () => show(city);
    }
    show(state.districtFilter==="all"?"":state.districtFilter);
  } catch {
    delete filter.dataset.started;
    filter.replaceChildren();
    summary.textContent = "Не удалось загрузить варианты. Открой вкладку ещё раз.";
  }
}

let weatherRequest;
async function showWeather(id,city) {
  const box=document.getElementById(id);
  box.dataset.city=city;
  box.hidden=true;
  const labels={nhatrang:"Нячанг",phuquoc:"Фукуок",danang:"Дананг"};
  if (!labels[city]) return;
  const put=(parent,tag,text)=>{
    const node=document.createElement(tag);
    if(text!=null) node.textContent=text;
    parent.append(node);
    return node;
  };
  try {
    weatherRequest ??= fetch("./weather.json",{cache:"no-cache"}).then(r=>r.json());
    const data=await weatherRequest;
    if (box.dataset.city!==city) return;
    const {days,normal}=data.cities[city];
    box.replaceChildren();
    const header=put(box,"header");
    put(header,"h3","Погода по дням · "+labels[city]);
    const link=put(header,"a","Open-Meteo · "+data.updated_date.split("-").reverse().join("."));
    link.href="https://open-meteo.com/";
    link.target="_blank";
    link.rel="noopener noreferrer";
    const strip=put(box,"div");
    strip.className="weather-days";
    strip.tabIndex=0;
    strip.setAttribute("aria-label","Погода по датам поездки");
    const number=x=>x==null?"—":x.toLocaleString("ru-RU",{maximumFractionDigits:1});
    for (const day of days) {
      const tile=put(strip,"div");
      const date=new Date(day.date+"T12:00:00Z");
      put(tile,"b",date.toLocaleDateString("ru-RU",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}));
      if (day.max==null) {
        tile.className="weather-later";
        put(tile,"span","Прогноз откроется за 16 дней");
        put(tile,"small","Норма января");
        put(tile,"strong",number(normal.max)+"° / "+number(normal.min)+"°");
        continue;
      }
      const code=day.code;
      const [symbol,alt]=code==null?["—","Нет данных"]:code===0?["☀️","Ясно"]:code<=2?["🌤️","Переменная облачность"]:
        code===3?["☁️","Облачно"]:code<=48?["🌫️","Туман"]:code>=95?["⛈️","Гроза"]:code<=57?["🌦️","Морось"]:["🌧️","Дождь"];
      const icon=put(tile,"span",symbol);
      icon.setAttribute("role","img");
      icon.setAttribute("aria-label",alt);
      icon.title=alt;
      put(tile,"strong",number(day.max)+"° / "+number(day.min)+"°");
      put(tile,"small",number(day.rain)+" мм · "+number(day.chance)+"%");
    }
    const note="День / ночь · осадки и вероятность. Норма января по ERA5 за 1991–2020 годы, осадки за месяц "+number(normal.rain)+" мм.";
    put(box,"small",note);
    box.hidden=false;
    strip.scrollLeft=0;
  } catch {
    weatherRequest=undefined;
    if (box.dataset.city===city) {
      box.textContent="Прогноз сейчас недоступен.";
      box.hidden=false;
    }
  }
}

function openGallery(option, index) {
  const dialog = document.getElementById("photo-viewer");
  const img = dialog.querySelector("img");
  const [close, prev, next] = dialog.querySelectorAll("button");
  const photos = option.photos;
  const move = step => {
    index = (index + step + photos.length) % photos.length;
    const photo = photos[index];
    img.alt = option.name + " · " + photo.label;
    img.src = photo.src;
    dialog.querySelector("span").textContent = photo.label + " · " + (index + 1) + " / " + photos.length;
  };
  dialog.querySelector("strong").textContent = option.name;
  close.onclick = () => dialog.close();
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  dialog.onkeydown = event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  };
  dialog.onclick = event => {
    const r = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom)) dialog.close();
  };
  let touch;
  img.ontouchstart = event => { touch = event.touches.length === 1 ? event.touches[0] : null; };
  img.ontouchend = event => {
    if (!touch) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.clientX;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(end.clientY - touch.clientY)) move(dx < 0 ? 1 : -1);
    touch = null;
  };
  move(0);
  dialog.showModal();
}
