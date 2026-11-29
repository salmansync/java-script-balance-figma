let mobileNumber = document.getElementById('mobileNumber');
let pin = document.getElementById('pin');
let loginBtn = document.getElementById('loginBtn');
let errorLogin = document.getElementById('errorLogin');
let loginPart = document.getElementById('loginPart');
let dashPart = document.getElementById('dashPart');
// ================================================
let addMoneyBtn = document.getElementById('addMoneyBtn');
let cashOutBtn = document.getElementById('cashOutBtn');
let addMoneyPart = document.getElementById('addMoneyPart');
let cashoutPart = document.getElementById('cashoutPart');
// ======================================================
let addBtn = document.getElementById('addBtn');
let outBtn = document.getElementById('outBtn');
let currentBalance = document.getElementById('currentBalance');
// ============================================================
let addAmount = document.getElementById('addAmount');
let addPin = document.getElementById('addPin');
let cashoutPin = document.getElementById('cashoutPin');
let cashoutAmount = document.getElementById('cashoutAmount');
// ==========================================================
let addMsg1 = document.getElementById('addMsg1');
let addMsg2 = document.getElementById('addMsg2');
// ==============================================
let cashoutMsg1 = document.getElementById('cashoutMsg1');
let cashoutMsg2 = document.getElementById('cashoutMsg2');
let cashoutMsg3 = document.getElementById('cashoutMsg3');
// ======================================================

loginBtn.addEventListener('click', () => {
  if (mobileNumber.value != '00000' || pin.value != '1234') {
    errorLogin.removeAttribute('hidden');
  } else {
    errorLogin.setAttribute('hidden', true);
    dashPart.removeAttribute('hidden', true);
    loginPart.setAttribute('hidden', true);
  }
});

addMoneyBtn.addEventListener('click', () => {
  addMoneyPart.removeAttribute('hidden', true);
  cashoutPart.setAttribute('hidden', true);
});

cashOutBtn.addEventListener('click', () => {
  cashoutPart.removeAttribute('hidden', true);
  addMoneyPart.setAttribute('hidden', true);
});

addBtn.addEventListener('click', () => {
  let balance = parseInt(currentBalance.innerText);
  let amount = parseInt(addAmount.value);

  if (addPin.value !== '1234') {
    addMsg1.removeAttribute('hidden', true);
    addMsg2.setAttribute('hidden', true);
  } else if (isNaN(amount) || amount <= 0) {
    addMsg1.setAttribute('hidden', true);
    addMsg2.removeAttribute('hidden', true);
  } else {
    let finalAmount = balance + amount;
    currentBalance.innerText = finalAmount;
    addMsg1.setAttribute('hidden', true);
    addMsg2.setAttribute('hidden', true);
    addAmount.value = '';
    addPin.value = '';
  }
});

outBtn.addEventListener('click', () => {
  let balance = parseInt(currentBalance.innerText);
  let amount = parseInt(cashoutAmount.value);

  if (cashoutPin.value !== '1234') {
    cashoutMsg1.removeAttribute('hidden', true);
    cashoutMsg2.setAttribute('hidden', true);
    cashoutMsg3.setAttribute('hidden', true);
  } else if (isNaN(amount) || amount <= 0) {
    cashoutMsg1.setAttribute('hidden', true);
    cashoutMsg2.removeAttribute('hidden', true);
    cashoutMsg3.setAttribute('hidden', true);
  } else if (amount > balance) {
    cashoutMsg1.setAttribute('hidden', true);
    cashoutMsg2.setAttribute('hidden', true);
    cashoutMsg3.removeAttribute('hidden', true);
  } else {
    let finalAmount = balance - amount;
    currentBalance.innerText = finalAmount;
    cashoutMsg1.setAttribute('hidden', true);
    cashoutMsg2.setAttribute('hidden', true);
    cashoutMsg3.setAttribute('hidden', true);
    cashoutAmount.value = '';
    cashoutPin.value = '';
  }
});
