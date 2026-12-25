function switchTab(tab) {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const tabs = document.querySelectorAll('.tab-btn');

  tabs.forEach(btn => btn.classList.remove('active'));

  if (tab === 'login') {
    loginForm.style.display = 'flex';
    signupForm.style.display = 'none';
    tabs[0].classList.add('active');
  } else {
    loginForm.style.display = 'none';
    signupForm.style.display = 'flex';
    tabs[1].classList.add('active');
  }
}

document.getElementById('signup-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem('laykaUsers')) || [];
  const email = document.getElementById('signup-email').value.trim();

  if (users.find(u => u.email === email)) {
    document.getElementById('signup-msg').textContent = 'An account with this email already exists.';
    return;
  }

  const newUser = {
    name: document.getElementById('signup-name').value.trim(),
    phone: document.getElementById('signup-phone').value.trim(),
    email,
    address: document.getElementById('signup-address').value.trim(),
    password: document.getElementById('signup-password').value,
    orders: []
  };

  users.push(newUser);
  localStorage.setItem('laykaUsers', JSON.stringify(users));
  localStorage.setItem('laykaCurrentUser', email);
  renderProfile();
});

document.getElementById('login-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const users = JSON.parse(localStorage.getItem('laykaUsers')) || [];

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    document.getElementById('login-msg').textContent = 'Invalid email or password.';
    return;
  }

  localStorage.setItem('laykaCurrentUser', email);
  renderProfile();
});

function logout() {
  localStorage.removeItem('laykaCurrentUser');
  renderProfile();
}

function renderProfile() {
  const currentEmail = localStorage.getItem('laykaCurrentUser');
  const authSection = document.getElementById('auth-section');
  const dashboard = document.getElementById('dashboard-section');

  if (!currentEmail) {
    authSection.style.display = 'block';
    dashboard.style.display = 'none';
    return;
  }

  const users = JSON.parse(localStorage.getItem('laykaUsers')) || [];
  const user = users.find(u => u.email === currentEmail);

  if (!user) {
    authSection.style.display = 'block';
    dashboard.style.display = 'none';
    return;
  }

  authSection.style.display = 'none';
  dashboard.style.display = 'block';

  document.getElementById('user-name-display').textContent = user.name;
  document.getElementById('user-email-display').textContent = user.email;
  document.getElementById('user-phone-display').textContent = user.phone;
  document.getElementById('user-address-display').textContent = user.address;

  const ordersList = document.getElementById('orders-list');
  if (!user.orders || user.orders.length === 0) {
    ordersList.innerHTML = '<p class="empty-orders">No orders placed yet.</p>';
    return;
  }

  ordersList.innerHTML = user.orders.map(order => `
    <div class="order-card">
      <p><strong>Order #${order.id}</strong> — ${order.date}</p>
      <p>Items: ${order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}</p>
      <p>Total: ₹${order.total.toLocaleString('en-IN')}</p>
      <p>Status: <span class="order-status">${order.status}</span></p>
    </div>
  `).join('');
}

renderProfile();