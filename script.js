const FANVUE_URL = "https://www.fanvue.com/stacy_miami/fv-3";
const TELEGRAM_URL = "https://t.me/+sWIekAl0YBMxNWVh";
const AGE_KEY = "stacy_age_confirmed";
const COUNTER_API_URL = "https://visitor.6developer.com/visit";
const COUNTER_TIME_ZONE = "Europe/Moscow";
const LOCAL_COUNTER_PREFIX = "stacy_monthly_visits";

const translations = {
  ru: {
    htmlLang: "ru",
    eyebrow: "private access",
    linksLabel: "Ссылки Stacy",
    fanvueLockedKicker: "закрытый вход",
    fanvueLockedTitle: "Fanvue",
    fanvueUnlockedKicker: "доступ открыт",
    fanvueUnlockedTitle: "Открыть Fanvue",
    fanvueLockedLabel: "Fanvue. Требуется подтверждение 18+",
    fanvueUnlockedLabel: "Открыть Fanvue",
    telegramKicker: "канал",
    telegramTitle: "Telegram",
    telegramLabel: "Открыть Telegram канал",
    confirmAge: "Да, мне есть 18+",
    denyAge: "Мне нет 18+",
    counterLabel: "переходов за месяц",
    whispers: [
      "закрытый канал уже открыт",
      "тихий вход без лишних слов",
      "новое появляется первым там",
      "private drop",
      "больше внутри",
      "для своих",
      "смотри продолжение",
      "без шума",
    ],
  },
  en: {
    htmlLang: "en",
    eyebrow: "private access",
    linksLabel: "Stacy links",
    fanvueLockedKicker: "locked entry",
    fanvueLockedTitle: "Fanvue",
    fanvueUnlockedKicker: "access open",
    fanvueUnlockedTitle: "Open Fanvue",
    fanvueLockedLabel: "Fanvue. 18 plus confirmation required",
    fanvueUnlockedLabel: "Open Fanvue",
    telegramKicker: "channel",
    telegramTitle: "Telegram",
    telegramLabel: "Open Telegram channel",
    confirmAge: "Yes, I am 18+",
    denyAge: "I am not 18+",
    counterLabel: "visits this month",
    whispers: [
      "the private channel is open",
      "quiet entry, no extra noise",
      "new drops appear there first",
      "private drop",
      "more inside",
      "for the close circle",
      "watch the rest",
      "without noise",
    ],
  },
  es: {
    htmlLang: "es",
    eyebrow: "acceso privado",
    linksLabel: "Enlaces de Stacy",
    fanvueLockedKicker: "entrada privada",
    fanvueLockedTitle: "Fanvue",
    fanvueUnlockedKicker: "acceso abierto",
    fanvueUnlockedTitle: "Abrir Fanvue",
    fanvueLockedLabel: "Fanvue. Se requiere confirmación 18+",
    fanvueUnlockedLabel: "Abrir Fanvue",
    telegramKicker: "canal",
    telegramTitle: "Telegram",
    telegramLabel: "Abrir canal de Telegram",
    confirmAge: "Sí, tengo 18+",
    denyAge: "No tengo 18+",
    counterLabel: "visitas este mes",
    whispers: [
      "el canal privado ya está abierto",
      "entrada silenciosa",
      "lo nuevo aparece primero ahí",
      "private drop",
      "hay mas dentro",
      "para los cercanos",
      "mira la continuación",
      "sin ruido",
    ],
  },
  de: {
    htmlLang: "de",
    eyebrow: "private access",
    linksLabel: "Stacy Links",
    fanvueLockedKicker: "privater eingang",
    fanvueLockedTitle: "Fanvue",
    fanvueUnlockedKicker: "zugang offen",
    fanvueUnlockedTitle: "Fanvue öffnen",
    fanvueLockedLabel: "Fanvue. 18 plus Bestätigung erforderlich",
    fanvueUnlockedLabel: "Fanvue öffnen",
    telegramKicker: "kanal",
    telegramTitle: "Telegram",
    telegramLabel: "Telegram Kanal öffnen",
    confirmAge: "Ja, ich bin 18+",
    denyAge: "Ich bin nicht 18+",
    counterLabel: "besuche diesen monat",
    whispers: [
      "der private kanal ist offen",
      "leiser eingang",
      "neues erscheint dort zuerst",
      "private drop",
      "mehr innen",
      "für den engen kreis",
      "sieh die fortsetzung",
      "ohne lärm",
    ],
  },
  fr: {
    htmlLang: "fr",
    eyebrow: "accès privé",
    linksLabel: "Liens de Stacy",
    fanvueLockedKicker: "entrée privée",
    fanvueLockedTitle: "Fanvue",
    fanvueUnlockedKicker: "acces ouvert",
    fanvueUnlockedTitle: "Ouvrir Fanvue",
    fanvueLockedLabel: "Fanvue. Confirmation 18+ requise",
    fanvueUnlockedLabel: "Ouvrir Fanvue",
    telegramKicker: "canal",
    telegramTitle: "Telegram",
    telegramLabel: "Ouvrir le canal Telegram",
    confirmAge: "Oui, j'ai 18+",
    denyAge: "Je n'ai pas 18+",
    counterLabel: "visites ce mois-ci",
    whispers: [
      "le canal privé est ouvert",
      "entrée discrète",
      "les nouveautés arrivent là-bas d'abord",
      "private drop",
      "plus à l'intérieur",
      "pour le cercle proche",
      "regarde la suite",
      "sans bruit",
    ],
  },
};

const whisperPositions = [
  ["8%", "12%", "0s"],
  ["58%", "8%", "1.8s"],
  ["24%", "52%", "3.2s"],
  ["72%", "46%", "4.6s"],
  ["42%", "78%", "6s"],
  ["4%", "82%", "7.4s"],
  ["78%", "76%", "8.8s"],
  ["36%", "28%", "10.2s"],
];

const fanvueButton = document.querySelector("#fanvueButton");
const ageDialog = document.querySelector("#ageDialog");
const confirmAge = document.querySelector("#confirmAge");
const denyAge = document.querySelector("#denyAge");
const fanvueKicker = document.querySelector("#fanvueKicker");
const fanvueTitle = document.querySelector("#fanvueTitle");
const telegramLink = document.querySelector("#telegramLink");
const visitCount = document.querySelector("#visitCount");
const whisperBoard = document.querySelector("#whisperBoard");

let currentLanguage = detectLanguage();
let copy = translations[currentLanguage];
let fanvueUnlocked = readAgeState();
let scheduledMonthKey = getMoscowMonthKey();

applyTranslations();
setFanvueState(fanvueUnlocked);
initCounter();

function detectLanguage() {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];

  for (const language of languages) {
    const base = language.toLowerCase().split("-")[0];
    if (translations[base]) {
      return base;
    }
  }

  return "en";
}

function applyTranslations() {
  copy = translations[currentLanguage] || translations.en;
  document.documentElement.lang = copy.htmlLang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[key]) {
      element.textContent = copy[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (copy[key]) {
      element.setAttribute("aria-label", copy[key]);
    }
  });

  telegramLink.setAttribute("aria-label", copy.telegramLabel);
  renderWhispers();
}

function renderWhispers() {
  whisperBoard.replaceChildren();

  copy.whispers.forEach((phrase, index) => {
    const position = whisperPositions[index % whisperPositions.length];
    const span = document.createElement("span");
    span.textContent = phrase;
    span.style.setProperty("--x", position[0]);
    span.style.setProperty("--y", position[1]);
    span.style.setProperty("--d", position[2]);
    whisperBoard.append(span);
  });
}

function readAgeState() {
  try {
    return localStorage.getItem(AGE_KEY) === "yes";
  } catch {
    return false;
  }
}

function saveAgeState() {
  try {
    localStorage.setItem(AGE_KEY, "yes");
  } catch {
    return;
  }
}

function setFanvueState(unlocked) {
  fanvueUnlocked = unlocked;
  fanvueButton.classList.toggle("is-unlocked", unlocked);
  fanvueButton.setAttribute("aria-label", unlocked ? copy.fanvueUnlockedLabel : copy.fanvueLockedLabel);

  if (unlocked) {
    fanvueButton.removeAttribute("aria-haspopup");
    fanvueButton.removeAttribute("aria-controls");
    fanvueKicker.textContent = copy.fanvueUnlockedKicker;
    fanvueTitle.textContent = copy.fanvueUnlockedTitle;
    saveAgeState();
  } else {
    fanvueButton.setAttribute("aria-haspopup", "dialog");
    fanvueButton.setAttribute("aria-controls", "ageDialog");
    fanvueKicker.textContent = copy.fanvueLockedKicker;
    fanvueTitle.textContent = copy.fanvueLockedTitle;
  }
}

fanvueButton.addEventListener("click", () => {
  if (fanvueUnlocked) {
    window.location.href = FANVUE_URL;
    return;
  }

  if (typeof ageDialog.showModal === "function") {
    ageDialog.showModal();
    return;
  }

  setFanvueState(true);
});

confirmAge.addEventListener("click", () => {
  ageDialog.close();
  setFanvueState(true);
});

denyAge.addEventListener("click", () => {
  window.location.href = TELEGRAM_URL;
});

ageDialog.addEventListener("click", (event) => {
  if (event.target === ageDialog) {
    ageDialog.close();
  }
});

async function initCounter() {
  let total;

  if (canUseRemoteCounter()) {
    try {
      total = await recordRemoteVisit();
    } catch {
      total = recordLocalVisit();
    }
  } else {
    total = recordLocalVisit();
  }

  animateCounter(total);
  scheduleMonthlyReset();
}

function canUseRemoteCounter() {
  const localHosts = ["localhost", "127.0.0.1", "0.0.0.0", "::1"];
  return window.location.protocol.startsWith("http") && window.location.hostname && !localHosts.includes(window.location.hostname);
}

async function recordRemoteVisit() {
  const response = await fetch(COUNTER_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      domain: getCounterNamespace(),
      timezone: COUNTER_TIME_ZONE,
      page_path: window.location.pathname,
      page_title: document.title,
    }),
  });

  if (!response.ok) {
    throw new Error("Counter request failed");
  }

  const data = await response.json();
  return Math.max(0, Number(data.totalCount) || 0);
}

function recordLocalVisit() {
  const key = `${LOCAL_COUNTER_PREFIX}_${getMoscowMonthKey()}`;

  try {
    const nextValue = (Number(localStorage.getItem(key)) || 0) + 1;
    localStorage.setItem(key, String(nextValue));
    return nextValue;
  } catch {
    return 1;
  }
}

function getCounterNamespace() {
  const host = window.location.hostname.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
  const path = window.location.pathname.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "home";
  return `stacy-miami-${host}-${path}-${getMoscowMonthKey()}`;
}

function getMoscowMonthKey(date = new Date()) {
  const parts = getMoscowParts(date);
  return `${parts.year}-${String(parts.month).padStart(2, "0")}`;
}

function getMoscowParts(date) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: COUNTER_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  return Object.fromEntries(
    formatter.formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, Number(part.value)]),
  );
}

function animateCounter(total) {
  const formatter = new Intl.NumberFormat(currentLanguage);
  const start = performance.now();
  const duration = 850;

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    visitCount.textContent = formatter.format(Math.round(total * eased));

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function scheduleMonthlyReset() {
  window.setTimeout(() => {
    const monthKey = getMoscowMonthKey();

    if (monthKey !== scheduledMonthKey) {
      scheduledMonthKey = monthKey;
      visitCount.textContent = "0";
    }

    scheduleMonthlyReset();
  }, Math.min(getMsUntilNextMoscowMonth(), 60 * 60 * 1000));
}

function getMsUntilNextMoscowMonth() {
  const now = new Date();
  const parts = getMoscowParts(now);
  const nextYear = parts.month === 12 ? parts.year + 1 : parts.year;
  const nextMonthIndex = parts.month === 12 ? 0 : parts.month;
  const nextMonthStartUtc = Date.UTC(nextYear, nextMonthIndex, 1, -3, 0, 0);
  return Math.max(1000, nextMonthStartUtc - now.getTime());
}
