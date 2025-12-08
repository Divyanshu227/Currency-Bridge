const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");
const result = document.getElementById("result");

const countryList = { USD:"US", EUR:"EU", GBP:"GB", INR:"IN", JPY:"JP", CNY:"CN", RUB:"RU", KRW:"KR", CHF:"CH", CAD:"CA",
  AUD:"AU", NZD:"NZ", SGD:"SG", HKD:"HK", PKR:"PK", BDT:"BD", LKR:"LK", NPR:"NP", AFN:"AF", MVR:"MV", AED:"AE", SAR:"SA",
  QAR:"QA", KWD:"KW", OMR:"OM", BHD:"BH", ILS:"IL", IRR:"IR", IQD:"IQ", JOD:"JO", YER:"YE", TRY:"TR", IDR:"ID", MYR:"MY",
  THB:"TH", PHP:"PH", VND:"VN", KHR:"KH", LAK:"LA", MMK:"MM", BND:"BN", TWD:"TW", MOP:"MO", KPW:"KP", MNT:"MN", ZAR:"ZA",
  NGN:"NG", KES:"KE", GHS:"GH", UGX:"UG", TZS:"TZ", EGP:"EG", MAD:"MA", DZD:"DZ", TND:"TN", XOF:"SN", XAF:"CM", ETB:"ET",
  RWF:"RW", BWP:"BW", NAD:"NA", ZMW:"ZM", SEK:"SE", NOK:"NO", DKK:"DK", PLN:"PL", CZK:"CZ", HUF:"HU", RON:"RO", BGN:"BG",
  HRK:"HR", RSD:"RS", UAH:"UA", ISK:"IS", MKD:"MK", ALL:"AL", BAM:"BA", MXN:"MX", BZD:"BZ", GTQ:"GT", HNL:"HN", NIO:"NI",
  CRC:"CR", PAB:"PA", CUC:"CU", CUP:"CU", DOP:"DO", HTG:"HT", JMD:"JM", TTD:"TT", BRL:"BR", ARS:"AR", CLP:"CL", COP:"CO",
  PEN:"PE", UYU:"UY", BOB:"BO", PYG:"PY", VES:"VE", GYD:"GY", SRD:"SR", FJD:"FJ", PGK:"PG", SBD:"SB", TOP:"TO", WST:"WS",
  VUV:"VU", KZT:"KZ", UZS:"UZ", TJS:"TJ", TMT:"TM", KGS:"KG", BTC:"US", ETH:"US", USDT:"US", BNB:"US" };

fetch("https://open.er-api.com/v6/latest/USD")
  .then(response => response.json())
  .then(data => {
    const rates = data.rates;

    for (let currency in rates) {
      fromCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
      toCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
    }

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
    updateFlag(fromCurrency, fromFlag);
    updateFlag(toCurrency, toFlag);
  });

fromCurrency.addEventListener("change", () => {
  updateFlag(fromCurrency, fromFlag);
});

toCurrency.addEventListener("change", () => {
  updateFlag(toCurrency, toFlag);
});

function updateFlag(select, flagImg) {
  const currencyCode = select.value;
  const countryCode = countryList[currencyCode];

  if (countryCode) {
    flagImg.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  } else {
    flagImg.src = "https://flagsapi.com/US/flat/64.png";
  }
}

function convert() {
  const amount = document.getElementById("amount").value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (amount === "" || amount <= 0) {
    alert("Enter a valid amount");
    return;
  }

  fetch(`https://open.er-api.com/v6/latest/${from}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.rates[to];
      const converted = (amount * rate).toFixed(2);
      result.innerHTML = `${amount} ${from} = ${converted} ${to}`;
    });
}
