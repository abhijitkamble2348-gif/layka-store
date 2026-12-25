const productsGrid = document.getElementById('shop-products');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const filterButtons = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('no-results');

// Keep original order so "Sort by: Featured" can restore it
const allCards = Array.from(productsGrid.querySelectorAll('.container'));
let activeCategory = 'all';

function getPrice(card) {
  const text = card.querySelector('.price').textContent;
  return parseInt(text.replace(/[^0-9]/g, ''), 10) || 0;
}

function applyFilters() {
  const searchText = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const sortValue = sortSelect ? sortSelect.value : 'default';

  // Filter matching cards
  let visibleCount = 0;
  allCards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const category = (card.dataset.category || '').toLowerCase();

    const matchesCategory =
      activeCategory === 'all' || category === activeCategory.toLowerCase();
    const matchesSearch = title.includes(searchText) || category.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  // Sort cards inside the grid
  let sortedCards = [...allCards];
  if (sortValue === 'low-high') {
    sortedCards.sort((a, b) => getPrice(a) - getPrice(b));
  } else if (sortValue === 'high-low') {
    sortedCards.sort((a, b) => getPrice(b) - getPrice(a));
  }
  sortedCards.forEach(card => productsGrid.appendChild(card));

  // Show/hide "No results" message
  if (noResults) {
    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  }
}

// Category filter button clicks
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category || 'all';
    applyFilters();
  });
});

// Live search & sort listeners
if (searchInput) searchInput.addEventListener('input', applyFilters);
if (sortSelect) sortSelect.addEventListener('change', applyFilters);

// Support category links from index.html (e.g. shop.html?category=Sunscreen)
const params = new URLSearchParams(window.location.search);
const urlCategory = params.get('category');
if (urlCategory) {
  const matchingBtn = Array.from(filterButtons).find(
    b => (b.dataset.category || '').toLowerCase() === urlCategory.toLowerCase()
  );
  if (matchingBtn) {
    filterButtons.forEach(b => b.classList.remove('active'));
    matchingBtn.classList.add('active');
    activeCategory = matchingBtn.dataset.category;
  }
}

// Add to Cart functionality
allCards.forEach(card => {
  const btn = card.querySelector('.buy-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const name = card.querySelector('h3').textContent.trim();
    const price = getPrice(card);
    const image = card.querySelector('img').getAttribute('src');

    let cart = JSON.parse(localStorage.getItem('laykaCart')) || [];
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem('laykaCart', JSON.stringify(cart));

    // Quick visual feedback on button
    const originalText = btn.textContent;
    btn.textContent = 'Added ✓';
    setTimeout(() => (btn.textContent = originalText), 1000);

    // Update navbar cart badge if navbar.js defines it
    if (typeof updateCartBadge === 'function') {
      updateCartBadge();
    }
  });
});

// Run once on page load
applyFilters();