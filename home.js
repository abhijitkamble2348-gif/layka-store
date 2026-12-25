document.querySelectorAll('.buy-btn').forEach(button => {
  button.addEventListener('click', function () {
    const card = this.closest('.container');
    const name = card.querySelector('h3').innerText;
    const priceText = card.querySelector('.price').innerText;
    const price = parseInt(priceText.replace(/[₹,]/g, ''), 10);
    const image = card.querySelector('img').getAttribute('src');

    let cart = JSON.parse(localStorage.getItem('laykaCart')) || [];
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem('laykaCart', JSON.stringify(cart));
    window.location.href = 'cart.html';
  });
});