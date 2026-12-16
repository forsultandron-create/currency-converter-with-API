// Free currency API, no access key needed
const API = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const CURRENCIES = {
  USD: "US Dollar", EUR: "Euro", KGS: "Kyrgyzstani Som", RUB: "Russian Ruble",
  KZT: "Kazakhstani Tenge", UZS: "Uzbekistani Som", GBP: "British Pound", CNY: "Chinese Yuan",
  JPY: "Japanese Yen", TRY: "Turkish Lira", CHF: "Swiss Franc", AED: "UAE Dirham",
  KRW: "South Korean Won", INR: "Indian Rupee", CAD: "Canadian Dollar", AUD: "Australian Dollar"
};

const $ = (id) => document.getElementById(id);

for (const select of [$("from"), $("to")]) {
  for (const [code, name] of Object.entries(CURRENCIES)) {
    select.add(new Option(`${code} - ${name}`, code));
  }
}

async function getRate(from, to) {
  const res = await fetch(`${API}${from.toLowerCase()}.json`);
  if (!res.ok) throw new Error("API error " + res.status);
  const data = await res.json();
  return data[from.toLowerCase()][to.toLowerCase()];
}

let request = 0; // ignore answers that arrive late

async function convert(showResult) {
  const id = ++request;
  const from = $("from").value;
  const to = $("to").value;
  const amount = Number($("amount").value);
  $("result").textContent = "-";
  $("rate").textContent = "Loading...";
  try {
    const rate = await getRate(from, to);
    if (id !== request) return;
    $("rate").textContent = `1 ${from} = ${rate.toFixed(6)} ${to}`;
    if (showResult) $("result").textContent = `${(amount * rate).toFixed(2)} ${to}`;
  } catch (error) {
    if (id === request) $("rate").textContent = "Could not load the rate";
  }
}

$("form").addEventListener("submit", (e) => { e.preventDefault(); convert(true); });
$("from").addEventListener("change", () => convert(false));
$("to").addEventListener("change", () => convert(false));
$("amount").addEventListener("input", () => { $("result").textContent = "-"; });
