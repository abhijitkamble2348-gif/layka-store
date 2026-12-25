function loadAdminDashboard() {
  const users = JSON.parse(localStorage.getItem('laykaUsers')) || [];

  const ordersBody = document.getElementById('admin-orders-body');
  const buyersBody = document.getElementById('admin-buyers-body');

  const searchInput = document.getElementById('admin-search');
  const statusFilter = document.getElementById('admin-status-filter');
  const searchText = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const selectedStatus = statusFilter ? statusFilter.value : 'All';

  let totalOrders = 0;
  let totalRevenue = 0;
  let filteredOrdersHtml = '';

  users.forEach((user, userIndex) => {
    const orders = user.orders || [];
    orders.forEach((order, orderIndex) => {
      totalOrders++;
      totalRevenue += order.total;

      const itemsList = order.items
        .map(item => `${item.name} (x${item.quantity})`)
        .join('<br>');

      const matchesStatus =
        selectedStatus === 'All' || order.status === selectedStatus;

      const searchableText = `${order.id} ${user.name} ${user.email} ${order.items.map(i => i.name).join(' ')}`.toLowerCase();
      const matchesSearch = searchableText.includes(searchText);

      if (matchesStatus && matchesSearch) {
        filteredOrdersHtml += `
          <tr>
            <td><strong>#${order.id}</strong></td>
            <td>${order.date}</td>
            <td>${user.name}<br><small>${user.email}</small></td>
            <td>${user.phone}<br><small>${user.address}</small></td>
            <td>${itemsList}</td>
            <td><strong>₹${order.total.toLocaleString('en-IN')}</strong><br><small>${order.payment || 'COD'}</small></td>
            <td>
              <select class="status-select" onchange="updateOrderStatus(${userIndex}, ${orderIndex}, this.value)">
                <option value="Order Placed" ${order.status === 'Order Placed' ? 'selected' : ''}>Order Placed</option>
                <option value="Packed" ${order.status === 'Packed' ? 'selected' : ''}>Packed</option>
                <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
              </select>
            </td>
          </tr>
        `;
      }
    });
  });

  // Update summary cards (always show overall store totals)
  document.getElementById('stat-buyers').textContent = users.length;
  document.getElementById('stat-orders').textContent = totalOrders;
  document.getElementById('stat-revenue').textContent = `₹${totalRevenue.toLocaleString('en-IN')}`;

  // Populate Orders table
  if (totalOrders === 0) {
    ordersBody.innerHTML = '<tr><td colspan="7" class="empty-row">No orders placed yet.</td></tr>';
  } else if (filteredOrdersHtml === '') {
    ordersBody.innerHTML = '<tr><td colspan="7" class="empty-row">No orders match your search or filter.</td></tr>';
  } else {
    ordersBody.innerHTML = filteredOrdersHtml;
  }

  // Populate Buyers table
  if (users.length === 0) {
    buyersBody.innerHTML = '<tr><td colspan="6" class="empty-row">No registered buyers yet.</td></tr>';
  } else {
    buyersBody.innerHTML = users
      .map((user, userIndex) => `
        <tr>
          <td><strong>${user.name}</strong></td>
          <td>${user.email}</td>
          <td>${user.phone}</td>
          <td>${user.address}</td>
          <td>${(user.orders || []).length}</td>
          <td>
            <button class="delete-btn" onclick="deleteUserAccount(${userIndex})">Delete</button>
          </td>
        </tr>
      `)
      .join('');
  }
}

function updateOrderStatus(userIndex, orderIndex, newStatus) {
  const users = JSON.parse(localStorage.getItem('laykaUsers')) || [];

  if (users[userIndex] && users[userIndex].orders[orderIndex]) {
    users[userIndex].orders[orderIndex].status = newStatus;
    localStorage.setItem('laykaUsers', JSON.stringify(users));
    loadAdminDashboard();
  }
}

function deleteUserAccount(userIndex) {
  const users = JSON.parse(localStorage.getItem('laykaUsers')) || [];
  const targetUser = users[userIndex];
  if (!targetUser) return;

  const confirmed = confirm(
    `Are you sure you want to delete the account for "${targetUser.name}" (${targetUser.email})?\n\nThis will also remove their orders.`
  );
  if (!confirmed) return;

  // If the deleted account is currently logged in, log them out
  const currentUserEmail = localStorage.getItem('laykaCurrentUser');
  if (currentUserEmail === targetUser.email) {
    localStorage.removeItem('laykaCurrentUser');
  }

  users.splice(userIndex, 1);
  localStorage.setItem('laykaUsers', JSON.stringify(users));
  loadAdminDashboard();
}

loadAdminDashboard();