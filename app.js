const USD_RATE = 83;

const RESORTS = {
  phuquoc: {
    name: "Фукуок",
    code: "pqc",
    weather: "+30…+32°C · вода +27°C · сухо",
    nightPrice: { comfort: 4200, hotel4: 8300 },
    foodDay: { normal: 3200, plus: 4600 },
    grabDay: 1400,
    flightsOne: { ufa: 80000, ekb: 74000, kzn: 76000, ren: 90000 },
    // Пакет на 14 ночей на двоих (перелёт + багаж + отель с завтраками + трансфер + страховка)
    package14: {
      ufa: { comfort: 215000, hotel4: 285000 },
      ekb: { comfort: 205000, hotel4: 270000 },
      kzn: { comfort: 212000, hotel4: 280000 },
      ren: { comfort: 245000, hotel4: 315000 }
    },
    hasPackage: true
  },
  nhatrang: {
    name: "Нячанг",
    code: "cxr",
    weather: "+26…+28°C · вода +24°C · сухо после 15 янв",
    nightPrice: { comfort: 2500, hotel4: 4800 },
    foodDay: { normal: 2500, plus: 3600 },
    grabDay: 1100,
    flightsOne: { ufa: 75000, ekb: 70000, kzn: 73000, ren: 86000 },
    package14: {
      ufa: { comfort: 205000, hotel4: 248000 },
      ekb: { comfort: 192000, hotel4: 235000 },
      kzn: { comfort: 202000, hotel4: 245000 },
      ren: { comfort: 232000, hotel4: 278000 }
    },
    hasPackage: true
  },
  danang: {
    name: "Дананг",
    code: "dad",
    weather: "+23…+25°C · вода +22°C · дожди, не пляж",
    nightPrice: { comfort: 2500, hotel4: 4500 },
    foodDay: { normal: 2400, plus: 3500 },
    grabDay: 1050,
    flightsOne: { ufa: 78000, ekb: 75000, kzn: 76000, ren: 88000 },
    package14: null,
    hasPackage: false
  },
  krabi: {
    name: "Краби",
    code: "kbv",
    weather: "+30…+32°C · вода +28°C · сухой высокий сезон (Таиланд)",
    nightPrice: { comfort: 4800, hotel4: 9500 },
    foodDay: { normal: 3400, plus: 5000 },
    grabDay: 1500,
    flightsOne: { ufa: 82000, ekb: 78000, kzn: 79000, ren: 92000 },
    package14: null,
    hasPackage: false
  }
};

const CITIES = {
  ufa: { name: "Уфа", code: "ufa", levelSlug: "Ufa-RU", hint: "Вылет из дома (такси ~1 500 ₽)", carFuel: 0, parkPerDay: 0, planeRT2: 0 },
  ekb: { name: "Екатеринбург", code: "svx", levelSlug: "Yekaterinburg-RU", hint: "530 км (~7 ч) · парковка P2 300 ₽/сут", carFuel: 7000, parkPerDay: 300, planeRT2: 18000 },
  kzn: { name: "Казань", code: "kzn", levelSlug: "Kazan-RU", hint: "530 км (~7 ч) · парковка P6/P7 400 ₽/сут", carFuel: 7000, parkPerDay: 400, planeRT2: 20000 },
  ren: { name: "Оренбург", code: "ren", levelSlug: "Orenburg-RU", hint: "370 км (~5 ч) · почти все рейсы через Москву", carFuel: 5000, parkPerDay: 200, planeRT2: 16000 }
};

const COMPARE_SCENARIOS = [
  {
    id: "pq-3",
    title: "Фукуок · 14 ночей · 3* / Апарты",
    resort: "phuquoc",
    housing: "comfort",
    city: "ufa",
    pkgBase: 215000,
    diyBase: 160000 + 4200 * 14 + 8000 + 3000, // билеты + жильё + страховка + трансфер
    winner: "pkg",
    winnerText: "Пакет выгоднее на ~15 000 ₽",
    notes: [
      "Прямой чартер без 2 пересадок + завтраки и трансфер уже включены.",
      "Минус пакета: стандартный номер — до оплаты проверь стол и Wi-Fi по отзывам."
    ]
  },
  {
    id: "pq-4",
    title: "Фукуок · 14 ночей · Отель 4*",
    resort: "phuquoc",
    housing: "hotel4",
    city: "ekb",
    pkgBase: 270000 + 11200, // тур из Екб + авто и парковка
    diyBase: 148000 + 11200 + 8300 * 14 + 8000 + 3000,
    winner: "pkg",
    winnerText: "Пакет выгоднее на ~16 000 ₽",
    notes: [
      "На Фукуоке 4* отели в январе дорогие в розницу — туроператорский блок сильно экономит.",
      "Из Екб выгодно, если разница в туре с Уфой больше 20–25 тыс. ₽."
    ]
  },
  {
    id: "nt-3",
    title: "Нячанг · 14 ночей · Кондо / 3*",
    resort: "nhatrang",
    housing: "comfort",
    city: "ufa",
    pkgBase: 205000,
    diyBase: 150000 + 2500 * 14 + 8000 + 3500,
    winner: "diy",
    winnerText: "Самостоятельно выгоднее на ~8 500 ₽",
    notes: [
      "В Нячанге кондо (Panorama, Gold Coast, Scenia Bay) стоят недорого и идеально подходят под работу 6 ч/день.",
      "На 18–21 день самостоятельный формат выигрывает безоговорочно."
    ]
  },
  {
    id: "nt-4",
    title: "Нячанг · 14 ночей · Отель 4*",
    resort: "nhatrang",
    housing: "hotel4",
    city: "ufa",
    pkgBase: 248000,
    diyBase: 150000 + 4800 * 14 + 8000 + 3500,
    winner: "diy",
    winnerText: "Самостоятельно дешевле на ~19 000 ₽",
    notes: [
      "Городские 4* в Нячанге стоят 4 000–5 500 ₽/ночь — переплачивать за пакет смысла меньше.",
      "Пакет стоит брать, только если поймаешь горящий прямой чартер в Камрань."
    ]
  }
];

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
  { id: "dates", text: "Вылет после 10–12 января, возврат до 4 февраля (окно без новогодних цен и без Тета)" },
  { id: "wifi", text: "Уточнить у хоста/отеля наличие письменного стола и замер Speedtest (от 50 Мбит/с)" },
  { id: "esim", text: "Оформить 2 eSIM Viettel как резервный интернет для рабочих созвонов" },
  { id: "cash", text: "Взять наличные доллары нового образца (синие купюры $100 без печатей и надрывов)" },
  { id: "ins", text: "Оформить медстраховку на двоих (если планируешь байк — нужна опция + МВУ категории А)" },
  { id: "grab", text: "Установить Grab и заранее привязать карту или подготовить наличные донги в аэропорту" }
];

const state = {
  mode: "diy",       // diy | package
  resort: "nhatrang", // phuquoc | nhatrang | danang
  city: "ufa",       // ufa | ekb | kzn | ren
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

function getLiveRoute(cityKey, resortKey) {
  if (!LIVE_PRICES || !LIVE_PRICES.routes) return null;
  return LIVE_PRICES.routes[`${cityKey}_${resortKey}`] || null;
}

function getRoadCost(cityKey, transfer, days, overnight = false) {
  if (cityKey === "ufa") return 1500;
  const c = CITIES[cityKey];
  const hotelExtra = overnight ? 5000 : 0;
  if (transfer === "plane") return c.planeRT2 + hotelExtra;
  if (cityKey === "ren") {
    const park = days <= 10 ? 2100 : 2100 + (days - 10) * 200;
    return c.carFuel + park + hotelExtra;
  }
  return c.carFuel + c.parkPerDay * days + hotelExtra;
}

function fmt(num) {
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function calculate(s) {
  const resort = RESORTS[s.resort];
  const effectiveMode = (s.mode === "package" && resort.hasPackage) ? "package" : "diy";
  const days = effectiveMode === "package" ? 14 : s.days;
  const roadCost = getRoadCost(s.city, s.transfer, days, s.overnight);

  const workDays = Math.round((days / 7) * 4);
  const freeDays = days - workDays;

  // Питание: в пакете завтраки включены, экономим ~20% на еде
  const baseFoodDay = resort.foodDay[s.food];
  const foodDay = effectiveMode === "package" ? Math.round(baseFoodDay * 0.8) : baseFoodDay;
  const foodTotal = foodDay * days;

  // Транспорт на месте (в пакете трансфер из аэропорта уже включён)
  const moveDay = s.transport === "bike" ? 650 : resort.grabDay;
  const airportTransfer = effectiveMode === "package" ? 0 : 3500;
  const moveTotal = moveDay * days + airportTransfer;

  // Экскурсии и поездки в выходные
  const tripsTotal = freeDays * 3500;

  // Работа и безопасность: в пакете базовая страховка включена (8000 ₽ экономии)
  const insurance = effectiveMode === "package" ? 0 : 8000;
  const esim = 2500;
  const cafes = workDays * 500;
  const workAndSafety = insurance + esim + cafes;

  let flightsTotal = 0;
  let housingTotal = 0;
  let packageTotal = 0;

  if (effectiveMode === "package") {
    packageTotal = resort.package14[s.city][s.housing];
  } else {
    flightsTotal = resort.flightsOne[s.city] * 2;
    housingTotal = resort.nightPrice[s.housing] * days;
  }

  const grandTotal = packageTotal + flightsTotal + housingTotal + roadCost + foodTotal + moveTotal + tripsTotal + workAndSafety;

  // Считаем альтернативу на 14 ночей для подсказки выгоды
  let comparisonNote = null;
  if (resort.hasPackage) {
    const pkg14Total = resort.package14[s.city][s.housing]
      + getRoadCost(s.city, s.transfer, 14)
      + Math.round(baseFoodDay * 0.8) * 14
      + moveDay * 14
      + 6 * 3500
      + 2500 + 8 * 500;

    const diy14Total = resort.flightsOne[s.city] * 2
      + resort.nightPrice[s.housing] * 14
      + getRoadCost(s.city, s.transfer, 14)
      + baseFoodDay * 14
      + (moveDay * 14 + 3500)
      + 6 * 3500
      + 8000 + 2500 + 8 * 500;

    const diff = diy14Total - pkg14Total;
    if (effectiveMode === "package") {
      if (diff > 0) {
        comparisonNote = {
          tone: "good",
          text: `На 14 ночей пакет экономит ~${fmt(diff)} ₽ по сравнению с самостоятельной поездкой (плюс прямой чартер и завтраки).`
        };
      } else {
        comparisonNote = {
          tone: "warn",
          text: `На 14 ночей самостоятельная поездка выходит дешевле на ~${fmt(Math.abs(diff))} ₽ и даёт свободный выбор апартов.`
        };
      }
    } else if (days === 14) {
      if (diff > 0) {
        comparisonNote = {
          tone: "warn",
          text: `Подсказка: ровно на 14 ночей пакетный тур на ${resort.name} дешевле на ~${fmt(diff)} ₽. Переключи формат на «Пакетный тур», чтобы сравнить.`
        };
      } else {
        comparisonNote = {
          tone: "good",
          text: `Отличный выбор: даже на 14 ночей самостоятельная поездка дешевле пакета на ~${fmt(Math.abs(diff))} ₽.`
        };
      }
    } else {
      comparisonNote = {
        tone: "info",
        text: `На ${days} дней самостоятельный формат оптимален: стандартные чартерные пакеты идут на 10–14 ночей.`
      };
    }
  } else {
    comparisonNote = {
      tone: "info",
      text: `В ${resort.name} прямых чартерных туров из регионов почти нет — оптимально лететь самостоятельно (можно с разными городами вылета и возврата).`
    };
  }

  return {
    effectiveMode,
    days,
    workDays,
    freeDays,
    roadCost,
    flightsTotal,
    housingTotal,
    packageTotal,
    foodTotal,
    foodDay,
    moveTotal,
    tripsTotal,
    workAndSafety,
    grandTotal,
    perDay: Math.round(grandTotal / days),
    comparisonNote
  };
}

function renderCalculator() {
  const resort = RESORTS[state.resort];
  const city = CITIES[state.city];
  const calc = calculate(state);

  // Hints & visibility
  document.getElementById("resort-weather-hint").textContent = resort.weather;
  document.getElementById("city-hint").textContent = city.hint;
  document.getElementById("mode-hint").textContent = calc.effectiveMode === "package"
    ? "Перелёт + отель (завтраки) + трансфер + страховка"
    : "Свободный выбор дат, апартов и маршрута";

  const danangNote = document.getElementById("danang-package-note");
  danangNote.classList.toggle("hidden", !(state.mode === "package" && !resort.hasPackage));

  const transferGroup = document.getElementById("transfer-group");
  transferGroup.classList.toggle("hidden", state.city === "ufa");

  const daysSlider = document.getElementById("days-slider");
  const daysGroup = document.getElementById("days-group");
  if (calc.effectiveMode === "package") {
    daysSlider.disabled = true;
    daysGroup.style.opacity = "0.55";
    document.getElementById("days-value").textContent = "14 ночей (пакет)";
  } else {
    daysSlider.disabled = false;
    daysGroup.style.opacity = "1";
    daysSlider.value = state.days;
    document.getElementById("days-value").textContent = `${state.days} дней`;
  }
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
  const modeLabel = calc.effectiveMode === "package" ? "Пакетный тур" : "Самостоятельно";
  document.getElementById("summary-kicker").textContent = `${resort.name} · ${city.name} · ${modeLabel} · ${calc.days} дн.`;
  document.getElementById("total-rub").textContent = `${fmt(calc.grandTotal)} ₽`;
  document.getElementById("total-usd").textContent = `≈ $${fmt(Math.round(calc.grandTotal / USD_RATE))} · ${fmt(calc.perDay)} ₽/день на двоих`;

  // Mobile sticky bar
  document.getElementById("mobile-sticky-label").textContent = `${resort.name} · ${calc.days} дн. · ${modeLabel}`;
  document.getElementById("mobile-sticky-total").textContent = `${fmt(calc.grandTotal)} ₽`;

  // Delta banner
  const banner = document.getElementById("delta-banner");
  banner.className = `delta-banner ${calc.comparisonNote.tone}`;
  banner.textContent = calc.comparisonNote.text;

  // Stacked bar segments
  const segments = calc.effectiveMode === "package"
    ? [
        { label: "Пакет + дорога", val: calc.packageTotal + calc.roadCost, color: "#0E4D45" },
        { label: "Питание", val: calc.foodTotal, color: "#D96B27" },
        { label: "Экскурсии", val: calc.tripsTotal, color: "#1B7A8A" },
        { label: "Транспорт и работа", val: calc.moveTotal + calc.workAndSafety, color: "#8C9B95" }
      ]
    : [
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
  const overnightSuffix = (state.city !== "ufa" && state.overnight) ? " + ночёвка" : "";
  const roadSub = state.city === "ufa"
    ? "Такси до аэропорта Уфы"
    : state.transfer === "car"
      ? `Авто Уфа ↔ ${city.name} + парковка (${calc.days} дн.)${overnightSuffix}`
      : `Перелёт Уфа ↔ ${city.name} (×2)${overnightSuffix}`;

  const liveRoute = getLiveRoute(state.city, state.resort);
  const bestFlight = liveRoute ? liveRoute.best_any : null;
  const flightSub = bestFlight
    ? `Aviasales: ${fmt(bestFlight.price)} ₽/чел · ${fmtDateRu(bestFlight.depart_date)}–${fmtDateRu(bestFlight.return_date)} (${bestFlight.changes === 0 ? "прямой" : `${bestFlight.changes} перес.`})`
    : `~${fmt(resort.flightsOne[state.city])} ₽ за человека туда-обратно (базовая оценка)`;

  const rows = [];
  if (calc.effectiveMode === "package") {
    rows.push({
      label: "Пакетный тур (14 ночей, ×2)",
      sub: "Перелёт, багаж, отель с завтраками, трансфер, страховка",
      val: calc.packageTotal
    });
  } else {
    rows.push({
      label: `Авиабилеты ${city.name} ↔ ${resort.name} (×2)`,
      sub: flightSub,
      val: calc.flightsTotal
    });
    rows.push({
      label: `Жильё (${calc.days} ночей)`,
      sub: `${state.housing === "comfort" ? "Апарты / 3*" : "Отель 4*"} · ${fmt(resort.nightPrice[state.housing])} ₽/ночь`,
      val: calc.housingTotal
    });
  }

  rows.push(
    { label: "Дорога до аэропорта", sub: roadSub, val: calc.roadCost },
    { label: "Питание на двоих", sub: `${calc.days} дн. × ${fmt(calc.foodDay)} ₽${calc.effectiveMode === "package" ? " (минус завтраки)" : ""}`, val: calc.foodTotal },
    { label: "Передвижение на месте", sub: state.transport === "grab" ? "Такси Grab + трансферы" : "Аренда байка + бензин", val: calc.moveTotal },
    { label: `Экскурсии и поездки (${calc.freeDays} вых.)`, sub: "3 свободных дня в неделю на двоих", val: calc.tripsTotal },
    {
      label: `Работа и связь (${calc.workDays} раб. дн.)`,
      sub: calc.effectiveMode === "package" ? "2 eSIM Viettel + кофейни/коворкинги" : "Страховка (×2) + 2 eSIM Viettel + кофейни",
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
  if (calc.effectiveMode === "package") {
    linkBtn.href = `https://level.travel/search/${city.levelSlug}-to-Any-VN`;
    linkBtn.textContent = `Смотреть туры из ${city.name} →`;
  } else if (bestFlight && bestFlight.url) {
    linkBtn.href = bestFlight.url;
    linkBtn.textContent = `Билеты ${city.name} → ${resort.name} (${fmtDateRu(bestFlight.depart_date)}) →`;
  } else {
    linkBtn.href = `https://www.aviasales.ru/routes/${city.code}/${resort.code}`;
    linkBtn.textContent = `Билеты ${city.name} → ${resort.name} →`;
  }
}

function renderCompareCards() {
  const container = document.getElementById("compare-cards");
  container.innerHTML = COMPARE_SCENARIOS.map((sc) => `
    <article class="compare-card">
      <div class="compare-head">
        <h3>${sc.title}</h3>
        <span class="winner-tag ${sc.winner}">${sc.winnerText}</span>
      </div>
      <div class="compare-bars">
        <div class="compare-box ${sc.winner === "pkg" ? "highlight" : ""}">
          <span>Пакет (база: перелёт+отель)</span>
          <strong>${fmt(sc.pkgBase)} ₽</strong>
          <small>Вкл. завтраки, трансфер, страховку</small>
        </div>
        <div class="compare-box ${sc.winner === "diy" ? "highlight" : ""}">
          <span>Самостоятельно (база)</span>
          <strong>${fmt(sc.diyBase)} ₽</strong>
          <small>Билеты + жильё + трансфер + страховка</small>
        </div>
      </div>
      <ul class="compare-notes">
        ${sc.notes.map((n) => `<li>${n}</li>`).join("")}
      </ul>
      <button type="button" class="apply-btn" data-apply-scenario="${sc.id}">
        Подставить в калькулятор →
      </button>
    </article>
  `).join("");

  container.querySelectorAll("[data-apply-scenario]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sc = COMPARE_SCENARIOS.find((x) => x.id === btn.dataset.applyScenario);
      if (!sc) return;
      state.resort = sc.resort;
      state.housing = sc.housing;
      state.city = sc.city;
      state.days = 14;
      state.mode = sc.winner === "pkg" ? "package" : "diy";
      renderCalculator();
      switchTab("calc");
      showToast(`Подставлено: ${sc.title}`);
    });
  });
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
  if (tabName === "chat" || location.hash === "#chat") {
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

  // District filter
  document.querySelectorAll("[data-district-resort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.districtFilter = btn.dataset.districtResort;
      document.querySelectorAll("[data-district-resort]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderDistricts();
    });
  });

  // Go to districts button in summary
  document.getElementById("goto-districts-btn").addEventListener("click", () => {
    state.districtFilter = state.resort;
    document.querySelectorAll("[data-district-resort]").forEach((b) => {
      b.classList.toggle("active", b.dataset.districtResort === state.resort);
    });
    renderDistricts();
    switchTab("districts");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Mobile sticky jump
  document.getElementById("mobile-jump-btn").addEventListener("click", () => {
    document.getElementById("summary-anchor").scrollIntoView({ behavior: "smooth" });
  });

  // Copy summary
  document.getElementById("copy-summary-btn").addEventListener("click", () => {
    const resort = RESORTS[state.resort];
    const city = CITIES[state.city];
    const calc = calculate(state);
    const modeLabel = calc.effectiveMode === "package" ? "Пакетный тур (14 ночей)" : `Самостоятельно (${calc.days} дн.)`;
    const text = [
      `Зимовка во Вьетнаме (январь 2027, на двоих)`,
      `${resort.name} · вылет: ${city.name} · ${modeLabel}`,
      `Итого: ${fmt(calc.grandTotal)} ₽ (~$${fmt(Math.round(calc.grandTotal / USD_RATE))}, ${fmt(calc.perDay)} ₽/день)`,
      calc.effectiveMode === "package"
        ? `- Пакетный тур: ${fmt(calc.packageTotal)} ₽`
        : `- Перелёт (×2): ${fmt(calc.flightsTotal)} ₽\n- Жильё: ${fmt(calc.housingTotal)} ₽`,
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

  grid.innerHTML = LIVE_PRICES.highlights.map((h) => {
    const chLabel = h.changes === 0 ? "Прямой рейс" : `${h.changes} перес.`;
    const directCls = h.changes === 0 ? "is-direct" : "";
    const routeTitle = h.open_jaw
      ? `${h.city_name} → ${h.resort_name} → ${h.return_city_name}`
      : `${h.city_name} → ${h.resort_name}`;
    const priceHtml = h.one_way
      ? `${fmt(h.price)} ₽ <small>/ чел в одну сторону (${fmt(h.price * 2)} ₽ ×2)</small>`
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
    if (!data || !data.flightsOne) throw new Error("empty");
    LIVE_PRICES = data;

    // Обновляем цены перелётов в RESORTS (только там, где есть реальная цифра)
    Object.entries(data.flightsOne).forEach(([resortKey, cityMap]) => {
      if (!RESORTS[resortKey] || !cityMap) return;
      Object.entries(cityMap).forEach(([cityKey, price]) => {
        if (typeof price === "number" && price > 0) {
          RESORTS[resortKey].flightsOne[cityKey] = price;
        }
      });
    });

    // Пересчитываем базу diyBase в COMPARE_SCENARIOS на актуальных билетах
    COMPARE_SCENARIOS.forEach((sc) => {
      const r = RESORTS[sc.resort];
      const f = r && r.flightsOne[sc.city];
      if (!f) return;
      const roadExtra = sc.city === "ekb" ? 11200 : 0;
      const transferExtra = sc.resort === "phuquoc" ? 3000 : 3500;
      sc.diyBase = f * 2 + roadExtra + r.nightPrice[sc.housing] * 14 + 8000 + transferExtra;
      const diff = sc.diyBase - sc.pkgBase;
      if (diff > 0) {
        sc.winner = "pkg";
        sc.winnerText = `Пакет выгоднее на ~${fmt(diff)} ₽`;
      } else {
        sc.winner = "diy";
        sc.winnerText = `Самостоятельно выгоднее на ~${fmt(Math.abs(diff))} ₽`;
      }
    });

    if (badge) {
      badge.textContent = `Живые цены: ${data.updated_label || "обновлено"}`;
      badge.classList.add("loaded");
    }
    renderCalculator();
    renderCompareCards();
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
  renderCompareCards();
  renderDistricts();
  renderChecklist();
  loadLivePrices();
});

function followChatHash() {
  if (location.hash === "#chat") switchTab("chat");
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
    sort.onchange = () => show(selected);
    function rate(parent,o) {
      const box = add(parent,"div");
      box.className = "chat-rate";
      if (o.price_nightly_family_rub) {
        add(box,"strong",rub(o.price_nightly_family_rub));
        add(box,"span"," / сутки с семьи");
        add(box,"div",rub(o.price_nightly_total_rub)+" / сутки на всех");
        if (o.status !== "Доступно") add(box,"b","Последняя цена · "+o.status);
      } else {
        add(box,"b",o.status);
      }
      add(box,"small",o.price_source+" · "+o.price_checked.split("-").reverse().slice(0,2).join("."));
    }
    function badges(parent,o) {
      const group = add(parent,"div");
      group.className = "chat-badges";
      const badge = add(group,"span",o.safety_badge);
      badge.className = "risk-" + o.safety_status;
      add(group,"span",o.windows_badge);
      if (o.city==="nhatrang") {
        const rooms = add(group,"span",o.three_rooms_available===true ? "3 номера доступны" :
          o.three_rooms_available===false ? "Нет 3 номеров на даты" : "3 номера не подтверждены");
        rooms.className = o.three_rooms_available===true ? "risk-safe" : "risk-caution";
      }
    }
    function total(o) {
      return o.price_total_rub ? "За "+o.nights+" ночей на всех "+rub(o.price_total_rub)+
        " · с семьи "+rub(o.price_per_family_rub) : o.price_note;
    }
    function show(city) {
      selected = city;
      for (const btn of filter.children) btn.setAttribute("aria-pressed", btn.value === city);
      result.replaceChildren();
      const items = data.options.filter(o => !city || o.city === city);
      items.sort((a,b) => Number(b.status==="Доступно")-Number(a.status==="Доступно") ||
        (sort.value==="top" && (Number(a.safety_status==="danger")-Number(b.safety_status==="danger") ||
          Number(b.is_top_pick)-Number(a.is_top_pick) ||
          Number(!!(b.has_balcony && b.has_panoramic_windows))-Number(!!(a.has_balcony && a.has_panoramic_windows)))) ||
        (a.price_nightly_family_rub || Infinity)-(b.price_nightly_family_rub || Infinity));
      if (!items.length) return add(result, "p", "Пока нет вариантов.");
      const table = add(result, "table");
      const labels = ["Жильё", "В сутки", "Итого", "Рынки и магазины", "Главный плюс"];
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
        if (o.is_top_pick && o.status==="Доступно") add(card, "mark", "★ Лучший выбор");
        add(card, "small", o.city_name + " · " + o.dates);
        add(card, "h3", o.name);
        rate(card,o);
        if (o.price_total_rub) add(card,"strong",total(o));
        add(card, "p", o.price_note);
        badges(card,o);
        if (o.rooms_availability_note) add(card,"p",o.rooms_availability_note);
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
          Статус:o.status, Рейтинг:o.rating || "Нет данных", Район:o.location_summary,
          Пляж:o.distance_beach, Аэропорт:o.distance_airport, Центр:o.distance_center,
          Покупки:o.markets_nearby, Досуг:o.attractions_nearby, Удобства:o.amenities,
          Плюсы:o.pros, Минусы:o.cons
        })) {
          add(dl, "dt", label);
          add(dl, "dd", value);
        }
        add(card, "p", o.verdict);
        const links = add(card, "footer");
        for (const [label,url] of [["Цена на "+o.price_source,o.price_url],["Карта",o.map_url],["Исходная ссылка",o.source_url]]) {
          if (!/^https:\/\//.test(url)) continue;
          const link = add(links, "a", label);
          Object.assign(link,{href:url,target:"_blank",rel:"noopener noreferrer"});
        }
      }
    }
    for (const [city,label] of [["","Все"],["nhatrang","Нячанг"],["phuquoc","Фукуок"]]) {
      const btn = add(filter,"button",label);
      btn.value = city;
      btn.onclick = () => show(city);
    }
    show("");
  } catch {
    delete filter.dataset.started;
    filter.replaceChildren();
    summary.textContent = "Не удалось загрузить варианты. Открой вкладку ещё раз.";
  }
}
