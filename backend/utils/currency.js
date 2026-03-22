// Static conversion rates (in production, use a live API)
const RATES = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095,
  AED: 0.044
};

const SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  AED: 'د.إ'
};

const convertPrice = (priceInINR, targetCurrency = 'INR') => {
  const rate = RATES[targetCurrency] || 1;
  return Math.round(priceInINR * rate * 100) / 100;
};

const getSupportedCurrencies = () => {
  return Object.keys(RATES).map(code => ({
    code,
    symbol: SYMBOLS[code],
    rate: RATES[code]
  }));
};

module.exports = { convertPrice, getSupportedCurrencies, RATES, SYMBOLS };
