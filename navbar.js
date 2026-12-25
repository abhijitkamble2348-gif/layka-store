function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem('laykaCart')) || [];
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartLinks = document.querySelectorAll('a[href="cart.html"]');
  cartLinks.forEach(link => {
    link.textContent = totalQty > 0 ? `Cart (${totalQty})` : 'Cart';
  });
}

updateCartBadge();