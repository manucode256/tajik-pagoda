// Луғати тарҷумаҳо
const i18n = {
  tg: {
    pageTitle: "Пагода — Обу ҳавои зиндаи ҷаҳон",
    title: "Пагода",
    subtitle: "Обу ҳавои зиндаи ҷаҳон",
    myLocation: "Ҷойгиршавии ман",
    searchPlaceholder: "Номи шаҳрро нависед (Душанбе, Москва, Лондон)...",
    searchBtn: "Ҷустуҷӯ",
    feelsLike: "Ҳис мешавад",
    humidity: "Намнокӣ",
    wind: "Шамол",
    windUnit: "км/с",
    pressure: "Фишор",
    pressureUnit: "гПа",
    uv: "Индекси UV",
    sun: "Тулуъ / Ғуруб",
    hourlyTitle: "Пешгӯии соатӣ (24 соат)",
    dailyTitle: "Пешгӯии 7-рӯза",
    today: "Имрӯз",
    weekdays: ["Якш", "Душ", "Сеш", "Чор", "Пан", "Ҷум", "Шан"],
    gpsLabel: "Макони шумо",
    errFetch: "Пайваст ба сервери обу ҳаво муяссар нашуд. Интернет-ро санҷед.",
    errGeoSupport: "Браузери шумо муайянкунии маконро дастгирӣ намекунад.",
    errGeoDenied: "Дастрасӣ ба макон рад карда шуд.",
    apiLang: "ru",
    cities: {
      dushanbe: "Душанбе",
      khujand: "Хуҷанд",
      moscow: "Москва",
      istanbul: "Истанбул",
      london: "Лондон",
      tokyo: "Токио",
      newyork: "Ню-Йорк",
    },
    weather: {
      0: ["Осмони соф", "Шаби соф"],
      1: "Асосан соф",
      2: "Қисман абрнок",
      3: "Абрнок",
      45: "Туман",
      48: "Тумани яхбаста",
      51: "Борони сабук",
      53: "Борони миёна",
      61: "Борон",
      63: "Борони сахт",
      65: "Борони шадид",
      71: "Барфи сабук",
      73: "Барф",
      75: "Барфи зиёд",
      80: "Борони кӯтоҳмуддат",
      95: "Раъду барқ",
      default: "Ҳавои тағйирёбанда",
    },
  },
  ru: {
    pageTitle: "Погода — Живая погода мира",
    title: "Погода",
    subtitle: "Живая погода по всему миру",
    myLocation: "Моё местоположение",
    searchPlaceholder: "Введите город (Душанбе, Москва, Лондон)...",
    searchBtn: "Поиск",
    feelsLike: "Ощущается",
    humidity: "Влажность",
    wind: "Ветер",
    windUnit: "км/ч",
    pressure: "Давление",
    pressureUnit: "гПа",
    uv: "УФ-индекс",
    sun: "Восход / Закат",
    hourlyTitle: "Почасовой прогноз (24 ч)",
    dailyTitle: "Прогноз на 7 дней",
    today: "Сегодня",
    weekdays: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    gpsLabel: "Ваше местоположение",
    errFetch: "Не удалось подключиться к серверу погоды. Проверьте интернет.",
    errGeoSupport: "Ваш браузер не поддерживает геолокацию.",
    errGeoDenied: "Доступ к местоположению отклонён.",
    apiLang: "ru",
    cities: {
      dushanbe: "Душанбе",
      khujand: "Худжанд",
      moscow: "Москва",
      istanbul: "Стамбул",
      london: "Лондон",
      tokyo: "Токио",
      newyork: "Нью-Йорк",
    },
    weather: {
      0: ["Ясное небо", "Ясная ночь"],
      1: "Преимущественно ясно",
      2: "Переменная облачность",
      3: "Пасмурно",
      45: "Туман",
      48: "Изморозь",
      51: "Лёгкая морось",
      53: "Умеренный дождь",
      61: "Дождь",
      63: "Сильный дождь",
      65: "Ливень",
      71: "Небольшой снег",
      73: "Снег",
      75: "Сильный снег",
      80: "Кратковременный дождь",
      95: "Гроза",
      default: "Переменная погода",
    },
  },
  en: {
    pageTitle: "Weather — Live Global Forecast",
    title: "Weather",
    subtitle: "Live global forecast",
    myLocation: "My Location",
    searchPlaceholder: "Enter a city (Dushanbe, Moscow, London)...",
    searchBtn: "Search",
    feelsLike: "Feels like",
    humidity: "Humidity",
    wind: "Wind",
    windUnit: "km/h",
    pressure: "Pressure",
    pressureUnit: "hPa",
    uv: "UV Index",
    sun: "Sunrise / Sunset",
    hourlyTitle: "Hourly Forecast (24h)",
    dailyTitle: "7-Day Forecast",
    today: "Today",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    gpsLabel: "Your Location",
    errFetch: "Could not connect to the weather server. Check your internet.",
    errGeoSupport: "Your browser does not support geolocation.",
    errGeoDenied: "Location access was denied.",
    apiLang: "en",
    cities: {
      dushanbe: "Dushanbe",
      khujand: "Khujand",
      moscow: "Moscow",
      istanbul: "Istanbul",
      london: "London",
      tokyo: "Tokyo",
      newyork: "New York",
    },
    weather: {
      0: ["Clear sky", "Clear night"],
      1: "Mostly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Rime fog",
      51: "Light drizzle",
      53: "Moderate rain",
      61: "Rain",
      63: "Heavy rain",
      65: "Torrential rain",
      71: "Light snow",
      73: "Snow",
      75: "Heavy snow",
      80: "Rain showers",
      95: "Thunderstorm",
      default: "Variable weather",
    },
  },
};

// Ҳолати барнома
const state = {
  lang: localStorage.getItem("weather_lang") || "tg",
  unit: "C",
  data: null,
  location: {
    key: "dushanbe",
    name: "Душанбе",
    country: "",
    lat: 38.5598,
    lon: 68.787,
  },
};

// Элементҳои DOM
const el = {
  body: document.body,
  effects: document.getElementById("weather-effects"),
  langSelect: document.getElementById("lang-select"),
  appTitle: document.getElementById("app-title"),
  appSubtitle: document.getElementById("app-subtitle"),
  geoBtn: document.getElementById("geo-btn"),
  geoBtnText: document.getElementById("geo-btn-text"),
  searchInput: document.getElementById("search-input"),
  searchBtn: document.getElementById("search-btn"),
  suggestions: document.getElementById("suggestions"),
  unitC: document.getElementById("unit-c"),
  unitF: document.getElementById("unit-f"),
  statusMsg: document.getElementById("status-msg"),
  cityName: document.getElementById("city-name"),
  locationMeta: document.getElementById("location-meta"),
  currentIcon: document.getElementById("current-icon"),
  currentTemp: document.getElementById("current-temp"),
  weatherDesc: document.getElementById("weather-desc"),
  lblFeels: document.getElementById("lbl-feels"),
  lblHumidity: document.getElementById("lbl-humidity"),
  lblWind: document.getElementById("lbl-wind"),
  lblPressure: document.getElementById("lbl-pressure"),
  lblUv: document.getElementById("lbl-uv"),
  lblSun: document.getElementById("lbl-sun"),
  hourlyTitle: document.getElementById("hourly-title"),
  dailyTitle: document.getElementById("daily-title"),
  feelsLike: document.getElementById("feels-like"),
  humidity: document.getElementById("humidity"),
  wind: document.getElementById("wind"),
  pressure: document.getElementById("pressure"),
  uvIndex: document.getElementById("uv-index"),
  sunTimes: document.getElementById("sun-times"),
  hourlyList: document.getElementById("hourly-list"),
  dailyList: document.getElementById("daily-list"),
};

function t() {
  return i18n[state.lang] || i18n.tg;
}

// Навсозии матнҳои интерфейс ба забони интихобшуда
function applyLanguage() {
  const dict = t();
  document.documentElement.lang = state.lang;
  document.title = dict.pageTitle;
  el.langSelect.value = state.lang;

  el.appTitle.textContent = dict.title;
  el.appSubtitle.textContent = dict.subtitle;
  el.geoBtnText.textContent = dict.myLocation;
  el.searchInput.placeholder = dict.searchPlaceholder;
  el.searchBtn.textContent = dict.searchBtn;

  el.lblFeels.textContent = dict.feelsLike;
  el.lblHumidity.textContent = dict.humidity;
  el.lblWind.textContent = dict.wind;
  el.lblPressure.textContent = dict.pressure;
  el.lblUv.textContent = dict.uv;
  el.lblSun.textContent = dict.sun;
  el.hourlyTitle.textContent = dict.hourlyTitle;
  el.dailyTitle.textContent = dict.dailyTitle;

  document.querySelectorAll(".chip").forEach((chip) => {
    const key = chip.dataset.key;
    if (dict.cities[key]) chip.textContent = dict.cities[key];
  });

  if (state.location.key && dict.cities[state.location.key]) {
    state.location.name = dict.cities[state.location.key];
  } else if (state.location.key === "gps") {
    state.location.name = dict.gpsLabel;
  }

  renderWeather();
}

function getWeatherInfo(code, isDay = 1) {
  const w = t().weather;
  const icons = {
    0: isDay ? "☀️" : "🌙",
    1: isDay ? "🌤️" : "🌙",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    53: "🌧️",
    61: "🌧️",
    63: "🌧️",
    65: "⛈️",
    71: "🌨️",
    73: "❄️",
    75: "❄️",
    80: "🌦️",
    95: "⛈️",
  };
  const themes = {
    0: isDay ? "day" : "night",
    1: isDay ? "day" : "night",
    2: "cloudy",
    3: "cloudy",
    45: "cloudy",
    48: "cloudy",
    51: "rain",
    53: "rain",
    61: "rain",
    63: "rain",
    65: "rain",
    71: "snow",
    73: "snow",
    75: "snow",
    80: "rain",
    95: "rain",
  };

  let text = w[code] || w.default;
  if (Array.isArray(text)) text = isDay ? text[0] : text[1];

  return {
    text,
    icon: icons[code] || "⛅",
    theme: themes[code] || "cloudy",
  };
}

function formatTemp(celsius) {
  const value = state.unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°`;
}

function showStatus(message) {
  if (!message) {
    el.statusMsg.classList.add("hidden");
    return;
  }
  el.statusMsg.textContent = message;
  el.statusMsg.classList.remove("hidden");
}

function renderEffects(theme) {
  el.effects.innerHTML = "";
  el.body.className = `theme-${theme}`;

  if (theme === "rain") {
    for (let i = 0; i < 45; i++) {
      const drop = document.createElement("div");
      drop.className = "rain-drop";
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.animationDuration = `${0.6 + Math.random() * 0.5}s`;
      drop.style.animationDelay = `${Math.random()}s`;
      el.effects.appendChild(drop);
    }
  } else if (theme === "snow") {
    for (let i = 0; i < 35; i++) {
      const flake = document.createElement("div");
      flake.className = "snow-flake";
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.animationDuration = `${3 + Math.random() * 3}s`;
      flake.style.animationDelay = `${Math.random() * 2}s`;
      el.effects.appendChild(flake);
    }
  } else if (theme === "night") {
    for (let i = 0; i < 50; i++) {
      const star = document.createElement("div");
      star.className = "star";
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 65}%`;
      star.style.animationDelay = `${Math.random() * 2.5}s`;
      el.effects.appendChild(star);
    }
  }
}

async function fetchWeather(lat, lon, name, country = "", key = null) {
  showStatus("");
  state.location = { key, name, country, lat, lon };

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,pressure_msl,wind_speed_10m` +
    `&hourly=temperature_2m,weather_code` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max` +
    `&timezone=auto`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("API error");
    state.data = await res.json();
    renderWeather();
  } catch {
    showStatus(t().errFetch);
  }
}

function renderWeather() {
  if (!state.data) return;
  const dict = t();
  const { current, hourly, daily } = state.data;
  const info = getWeatherInfo(current.weather_code, current.is_day);

  renderEffects(info.theme);

  el.cityName.textContent = state.location.name;
  el.locationMeta.textContent = [
    state.location.country,
    `${state.location.lat.toFixed(2)}, ${state.location.lon.toFixed(2)}`,
  ]
    .filter(Boolean)
    .join(" • ");

  el.currentIcon.textContent = info.icon;
  el.currentTemp.textContent = formatTemp(current.temperature_2m);
  el.weatherDesc.textContent = info.text;

  el.feelsLike.textContent = formatTemp(current.apparent_temperature);
  el.humidity.textContent = `${current.relative_humidity_2m}%`;
  el.wind.textContent = `${Math.round(current.wind_speed_10m)} ${dict.windUnit}`;
  el.pressure.textContent = `${Math.round(current.pressure_msl)} ${dict.pressureUnit}`;
  el.uvIndex.textContent = daily.uv_index_max?.[0] ?? "—";

  const sunrise = daily.sunrise?.[0]?.split("T")[1] || "--:--";
  const sunset = daily.sunset?.[0]?.split("T")[1] || "--:--";
  el.sunTimes.textContent = `${sunrise} / ${sunset}`;

  el.hourlyList.innerHTML = "";
  const nowIndex = hourly.time.findIndex((time) => time >= current.time);
  const start = Math.max(0, nowIndex);

  for (let i = start; i < Math.min(start + 24, hourly.time.length); i++) {
    const time = hourly.time[i].split("T")[1];
    const hInfo = getWeatherInfo(hourly.weather_code[i], 1);
    const item = document.createElement("div");
    item.className = "hourly-item";
    item.innerHTML = `
      <span class="muted">${time}</span>
      <span>${hInfo.icon}</span>
      <strong>${formatTemp(hourly.temperature_2m[i])}</strong>
    `;
    el.hourlyList.appendChild(item);
  }

  el.dailyList.innerHTML = "";
  for (let i = 0; i < daily.time.length; i++) {
    const date = new Date(daily.time[i]);
    const dayName = i === 0 ? dict.today : dict.weekdays[date.getDay()];
    const dInfo = getWeatherInfo(daily.weather_code[i], 1);

    const row = document.createElement("div");
    row.className = "daily-item";
    row.innerHTML = `
      <strong>${dayName}</strong>
      <span>${dInfo.icon}</span>
      <span class="muted">${dInfo.text}</span>
      <span>${formatTemp(daily.temperature_2m_min[i])} / <strong>${formatTemp(daily.temperature_2m_max[i])}</strong></span>
    `;
    el.dailyList.appendChild(row);
  }
}

let searchTimer;
async function searchCities(query) {
  if (query.trim().length < 2) {
    el.suggestions.classList.add("hidden");
    return;
  }

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=${t().apiLang}&format=json`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    el.suggestions.innerHTML = "";

    if (!data.results || data.results.length === 0) {
      el.suggestions.classList.add("hidden");
      return;
    }

    data.results.forEach((city) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${city.name}</span><span class="muted">${city.country || ""}</span>`;
      li.addEventListener("click", () => {
        el.suggestions.classList.add("hidden");
        el.searchInput.value = city.name;
        fetchWeather(city.latitude, city.longitude, city.name, city.country || "", null);
      });
      el.suggestions.appendChild(li);
    });

    el.suggestions.classList.remove("hidden");
  } catch {
    el.suggestions.classList.add("hidden");
  }
}

// Ҳодисаҳо (Events)
el.langSelect.addEventListener("change", (e) => {
  state.lang = e.target.value;
  localStorage.setItem("weather_lang", state.lang);
  applyLanguage();
});

el.searchInput.addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => searchCities(e.target.value), 300);
});

el.searchBtn.addEventListener("click", () => searchCities(el.searchInput.value));

el.geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showStatus(t().errGeoSupport);
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude, t().gpsLabel, "GPS", "gps"),
    () => showStatus(t().errGeoDenied)
  );
});

el.unitC.addEventListener("click", () => {
  state.unit = "C";
  el.unitC.classList.add("active");
  el.unitF.classList.remove("active");
  renderWeather();
});

el.unitF.addEventListener("click", () => {
  state.unit = "F";
  el.unitF.classList.add("active");
  el.unitC.classList.remove("active");
  renderWeather();
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.dataset.key;
    fetchWeather(
      Number(chip.dataset.lat),
      Number(chip.dataset.lon),
      t().cities[key],
      "",
      key
    );
  });
});

// Оғози кор
applyLanguage();
fetchWeather(state.location.lat, state.location.lon, t().cities.dushanbe, "", "dushanbe");