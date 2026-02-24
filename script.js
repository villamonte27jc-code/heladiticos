/* =========================
   HeladiTicos - Marketing + UI
   Persistencia en localStorage (CRM + analytics)
   ========================= */

const STORAGE_KEY = "heladiticos_analytics_v1";
const CART_KEY = "heladiticos_cart_v1";
const LEADS_KEY = "leads";

const PRICE_MAP = {
  "Cocoloco": 800,
  "Piña Colada": 800,
  "Fresa Limón": 750,
  "Chocolate Premium": 850,
  "Maracuyá Cream": 800,
  "Piña Hierbabuena": 750
};

function loadAnalytics() {
  const base = {
    visits: 0,
    promoClicks: 0,
    cartAdds: 0,
    checkouts: 0,
    flavorClicks: {},
    activity: []
  };
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? { ...base, ...JSON.parse(saved) } : base;
}

function saveAnalytics(a) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(a));
}

function pushActivity(a, weight = 1) {
  a.activity.push({ t: Date.now(), w: weight });
  if (a.activity.length > 10) a.activity.shift();
}

function trackEvent(type, data = {}) {
  const a = loadAnalytics();

  if (type === "visit") a.visits += 1;
  if (type === "promo_click") a.promoClicks += 1;
  if (type === "cart_add") a.cartAdds += 1;
  if (type === "checkout") a.checkouts += 1;

  if (type === "flavor_click" && data.flavor) {
    a.flavorClicks[data.flavor] = (a.flavorClicks[data.flavor] || 0) + 1;
  }
  if (type === "cart_add" && data.flavor) {
    a.flavorClicks[data.flavor] = (a.flavorClicks[data.flavor] || 0) + 1;
  }

  const weightMap = {
    visit: 1,
    flavor_click: 2,
    promo_click: 3,
    cart_add: 4,
    lead: 5,
    checkout: 6
  };
