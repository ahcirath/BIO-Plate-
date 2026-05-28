const quantity = document.getElementById('quantity');
const redeemCode = document.getElementById('redeemCode');
const totalPrice = document.getElementById('totalPrice');
const applyCodeButton = document.getElementById('applyCodeButton');
const orderButton = document.getElementById('orderButton');
const orderMessage = document.getElementById('orderMessage');

const priceMap = {
  5: 2.50,
  15: 8.50
};
const discountCode = 'AHCIRATH';
const discountAmount = 0.50;
const storageKey = 'bioPlateRedeemUsed';
let currentPrice = priceMap[quantity.value];
let discountApplied = false;

function updatePrice() {
  currentPrice = priceMap[quantity.value];
  if (discountApplied) {
    totalPrice.textContent = `$${(currentPrice - discountAmount).toFixed(2)}`;
  } else {
    totalPrice.textContent = `$${currentPrice.toFixed(2)}`;
  }
}

function showMessage(message, isError = false) {
  orderMessage.textContent = message;
  orderMessage.style.color = isError ? '#b32f2f' : '#1f6b30';
}

quantity.addEventListener('change', () => {
  discountApplied = false;
  redeemCode.value = '';
  updatePrice();
  showMessage('Select a redemption code if you want the first-use discount.');
});

applyCodeButton.addEventListener('click', () => {
  const code = redeemCode.value.trim();
  const used = localStorage.getItem(storageKey) === 'true';

  if (used) {
    showMessage('The redemption code has already been used. Only first use is allowed.', true);
    return;
  }

  if (!code) {
    showMessage('Please enter the redemption code AHCIRATH to get $0.50 off.', true);
    return;
  }

  if (code.toUpperCase() !== discountCode) {
    showMessage('That code is not valid. Use AHCIRATH exactly.', true);
    return;
  }

  discountApplied = true;
  localStorage.setItem(storageKey, 'true');
  updatePrice();
  showMessage('Discount applied! $0.50 has been subtracted from your total.');
});

orderButton.addEventListener('click', () => {
  const selectedQty = quantity.value;
  const finalPrice = discountApplied ? currentPrice - discountAmount : currentPrice;
  const hasRedeem = discountApplied ? 'Yes' : 'No';

  const message = `Pre-order requested for ${selectedQty} plates. Total: $${finalPrice.toFixed(2)}. Discount used: ${hasRedeem}.\nContact rathtzy984@gmail.com or 0882241146 on Telegram.`;
  showMessage('Thank you! Your pre-order is ready. Contact us to complete payment.');
  console.log(message);
});

updatePrice();
showMessage('Choose the bundle and apply code AHCIRATH if this is your first redemption.');
