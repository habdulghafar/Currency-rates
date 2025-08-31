const supportedCodes = [
  "AUD","BDT","CAD","EGP","EUR","INR","JOD","SAR",
  "NPR","PKR","PHP","LKR","TRY","AED","GBP","USD","KWD"
];

let exchangeRates = {};
let currencies = {};
const apiURL = "https://open.er-api.com/v6/latest/USD";

async function getRates() {
  try {
    const response = await fetch(apiURL);
    const data = await response.json();
    exchangeRates = data.rates;

    // أسماء العملات المختارة
    currencies = {
      AUD: "دولار أسترالي",
      BDT: "تاكا بنجلاديشي",
      CAD: "دولار كندي",
      EGP: "جنيه مصري",
      EUR: "يورو",
      INR: "روبية هندية",
      JOD: "دينار أردني",
      SAR: "ريال سعودي",
      NPR: "روبية نيبالية",
      PKR: "روبية باكستانية",
      PHP: "بيزو فلبيني",
      LKR: "روبية سريلانكية",
      TRY: "ليرة تركية",
      AED: "درهم إماراتي",
      GBP: "جنيه إسترليني",
      USD: "دولار أمريكي",
      KWD: "دينار كويتي 🇰🇼"
    };

    fillCurrencyOptions();
    document.getElementById("date").innerText =
      `📅 أسعار الصرف بتاريخ: ${new Date().toLocaleDateString("ar-EG")}`;

  } catch (error) {
    document.getElementById("date").innerText = "⚠️ لم يتم تحميل الأسعار!";
    console.error(error);
  }
}

function fillCurrencyOptions() {
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  from.innerHTML = "";
  to.innerHTML = "";

  supportedCodes.forEach(code => {
    if (exchangeRates[code] !== undefined) {
      const name = currencies[code] || code;
      const option1 = new Option(`${code} – ${name}`, code);
      const option2 = new Option(`${code} – ${name}`, code);
      from.add(option1);
      to.add(option2);
    }
  });

  from.value = "USD";
  to.value = "KWD"; // نخلي الدينار الكويتي افتراضيًا للتحويل
}

function setupSearch(inputId, selectId) {
  const input = document.getElementById(inputId);
  const select = document.getElementById(selectId);

  input.addEventListener("keyup", () => {
    let filter = input.value.toLowerCase();
    Array.from(select.options).forEach(option => {
      let text = option.textContent.toLowerCase();
      option.style.display = text.includes(filter) ? "" : "none";
    });
  });
}

function convert() {
  let amount = document.getElementById("amount").value;
  let from = document.getElementById("from").value;
  let to = document.getElementById("to").value;

  if (!amount || amount <= 0) {
    document.getElementById("result").innerText = "❌ أدخل مبلغ صالح";
    return;
  }
  if (from === to) {
    document.getElementById("result").innerText = "❌ اختر عملتين مختلفتين";
    return;
  }

  let result = (amount / exchangeRates[from]) * exchangeRates[to];
  document.getElementById("result").innerText =
    `${amount} ${currencies[from]} = ${result.toFixed(2)} ${currencies[to]}`;
}

window.onload = async () => {
  await getRates();
  setupSearch("searchFrom", "from");
  setupSearch("searchTo", "to");
};
