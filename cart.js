let appliedDiscount = 0;

function loadCart() {
  const cart = JSON.parse(localStorage.getItem('laykaCart')) || [];
  const container = document.getElementById('cart-items-container');
  const summary = document.getElementById('cart-summary');
  const subtotalEl = document.getElementById('cart-subtotal');
  const discountRow = document.getElementById('discount-row');
  const discountEl = document.getElementById('cart-discount');
  const totalEl = document.getElementById('cart-total');

  if (!container || !summary) return;

  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-msg">
        <p>Your cart is currently empty.</p>
        <a href="index.html" class="continue-link">Continue Shopping</a>
      </div>
    `;
    summary.style.display = 'none';
    if (typeof updateCartBadge === 'function') updateCartBadge();
    return;
  }

  summary.style.display = 'block';
  let subtotal = 0;

  cart.forEach((item, index) => {
    subtotal += item.price * item.quantity;

    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="item-details">
        <h3>${item.name}</h3>
        <p>₹${item.price.toLocaleString('en-IN')}</p>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
    `;
    container.appendChild(itemDiv);
  });

  const discountAmount = Math.round(subtotal * appliedDiscount);
  const finalTotal = subtotal - discountAmount;

  subtotalEl.textContent = subtotal.toLocaleString('en-IN');

  if (discountAmount > 0) {
    discountRow.style.display = 'block';
    discountEl.textContent = discountAmount.toLocaleString('en-IN');
  } else {
    discountRow.style.display = 'none';
  }

  totalEl.textContent = finalTotal.toLocaleString('en-IN');

  if (typeof updateCartBadge === 'function') {
    updateCartBadge();
  }
}

function applyCoupon() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  const msg = document.getElementById('coupon-msg');

  if (code === 'LAYKA10') {
    appliedDiscount = 0.10;
    msg.style.color = '#2e7d32';
    msg.textContent = 'Coupon LAYKA10 applied! You saved 10%.';
  } else {
    appliedDiscount = 0;
    msg.style.color = '#c0392b';
    msg.textContent = 'Invalid coupon code. Try LAYKA10.';
  }

  loadCart();
}

function changeQty(index, delta) {
  let cart = JSON.parse(localStorage.getItem('laykaCart')) || [];
  cart[index].quantity += delta;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem('laykaCart', JSON.stringify(cart));
  loadCart();
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem('laykaCart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('laykaCart', JSON.stringify(cart));
  loadCart();
}

function toggleUPI() {
  const selected = document.querySelector('input[name="payment"]:checked').value;
  const upiBox = document.getElementById('upi-box');
  upiBox.style.display = selected === 'UPI / G-Pay' ? 'block' : 'none';
}

function checkout() {
  const currentEmail = localStorage.getItem('laykaCurrentUser');
  if (!currentEmail) {
    alert('Please login or create a profile first to place your order.');
    window.location.href = 'profile.html';
    return;
  }

  const cart = JSON.parse(localStorage.getItem('laykaCart')) || [];
  if (cart.length === 0) return;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * appliedDiscount);
  const total = subtotal - discountAmount;
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  const orderId = Math.floor(100000 + Math.random() * 900000);

  const users = JSON.parse(localStorage.getItem('laykaUsers')) || [];
  const userIndex = users.findIndex(u => u.email === currentEmail);

  if (userIndex !== -1) {
    users[userIndex].orders.unshift({
      id: orderId,
      date: new Date().toLocaleDateString('en-IN'),
      items: cart,
      total,
      payment: paymentMethod,
      status: 'Order Placed'
    });
    localStorage.setItem('laykaUsers', JSON.stringify(users));
  }

  const itemsText = cart.map(i => `${i.name} (x${i.quantity})`).join(', ');
  const waMessage = encodeURIComponent(
    `Hi LAYKA! I just placed Order #${orderId}.\nItems: ${itemsText}\nTotal: ₹${total}\nPayment: ${paymentMethod}`
  );

  localStorage.removeItem('laykaCart');

  const sendWA = confirm(
    `Order #${orderId} placed successfully via ${paymentMethod}!\n\nClick OK to confirm your order on WhatsApp, or Cancel to view your profile.`
  );

  if (sendWA) {
    window.open(`https://wa.me/918010186408?text=${waMessage}`, '_blank');
  }

  window.location.href = 'profile.html';
}

loadCart();