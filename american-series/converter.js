// Конвертер валют из американских сериалов: данные берутся из currencies.json
const DATA_URL = 'currencies.json';
let currencies = [];

const amountInput = document.getElementById('amount');
const fromSelect = document.getElementById('from');
const toSelect = document.getElementById('to');
const resultBox = document.getElementById('result');
const ratesBody = document.getElementById('rates');

async function loadCurrencies() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    currencies = data.currencies;
    fillSelects();
    fillTable();
    convert();
  } catch (error) {
    console.error(error);
    resultBox.textContent = 'Не удалось загрузить currencies.json. Откройте сайт через Live Server.';
  }
}

function fillSelects() {
  currencies.forEach(function (c) {
    const text = c.symbol + ' ' + c.name + ' (' + c.code + ')';
    fromSelect.add(new Option(text, c.code));
    toSelect.add(new Option(text, c.code));
  });
  fromSelect.value = 'GLD';
  toSelect.value = 'USD';
}

function fillTable() {
  ratesBody.innerHTML = '';
  currencies.forEach(function (c) {
    const row = document.createElement('tr');
    row.innerHTML = '<td>' + c.symbol + ' ' + c.name + '<br><span class="note">' + c.description + '</span></td>' +
      '<td><a href="' + c.page + '">' + c.series + '</a></td><td class="r">' + c.rate + '</td>';
    ratesBody.appendChild(row);
  });
}

function format(n) {
  return Number(n.toFixed(4)).toLocaleString('ru-RU');
}

function convert() {
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount < 0) {
    resultBox.textContent = 'Введите число, не меньше нуля';
    return;
  }
  const from = currencies.find(function (c) { return c.code === fromSelect.value; });
  const to = currencies.find(function (c) { return c.code === toSelect.value; });
  const result = amount * from.rate / to.rate;
  resultBox.innerHTML = format(amount) + ' ' + from.symbol + ' ' + from.name + ' = <b>' +
    format(result) + ' ' + to.symbol + ' ' + to.name + '</b>';
}

amountInput.addEventListener('input', convert);
fromSelect.addEventListener('change', convert);
toSelect.addEventListener('change', convert);
document.getElementById('swap').addEventListener('click', function () {
  const tmp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = tmp;
  convert();
});

document.addEventListener('DOMContentLoaded', loadCurrencies);
