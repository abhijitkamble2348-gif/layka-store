const productDetails = {
  "Vitamin C Face Serum": {
    category: "Face Care",
    desc: "A fast-absorbing brightening serum that fades dark spots, boosts radiance, and leaves skin feeling fresh and hydrated.",
    ingredients: "10% Vitamin C, Hyaluronic Acid, Ferulic Acid",
    skinType: "All skin types, especially dull or uneven skin"
  },
  "Aloe Vera Face Cream": {
    category: "Face Care",
    desc: "A lightweight, soothing daily moisturizer that locks in hydration without clogging pores or feeling greasy.",
    ingredients: "Organic Aloe Vera, Glycerin, Vitamin E",
    skinType: "Normal, dry, and sensitive skin"
  },
  "Watermelon Sunscreen": {
    category: "Sunscreen",
    desc: "Broad-spectrum SPF 50 gel sunscreen with a cooling finish and zero white cast—perfect under makeup or on its own.",
    ingredients: "Watermelon Extract, Niacinamide, Hyaluronic Acid",
    skinType: "Oily, combination, and normal skin"
  },
  "Retinol Night Cream": {
    category: "Face Care",
    desc: "An overnight renewal cream designed to smooth fine lines, refine texture, and support natural skin repair while you sleep.",
    ingredients: "Encapsulated Retinol, Ceramides, Peptides",
    skinType: "Normal to dry skin (use at night)"
  },
  "Matte Finish Sunscreen": {
    category: "Sunscreen",
    desc: "Sweat-resistant SPF 50 protection with a velvety matte finish that keeps midday shine under control.",
    ingredients: "Green Tea Extract, Zinc Oxide, Silica",
    skinType: "Oily and acne-prone skin"
  },
  "Shea Butter Body Lotion": {
    category: "Body Care",
    desc: "Deeply nourishing everyday body lotion that softens rough patches and wraps skin in a subtle, warm scent.",
    ingredients: "Raw Shea Butter, Cocoa Butter, Almond Oil",
    skinType: "Dry to normal skin"
  }
};

function openProductModal(card) {
  const title = card.querySelector('h3').textContent.trim();
  const priceText = card.querySelector('.price').textContent.trim();
  const imgSrc = card.querySelector('img').getAttribute('src');
  const details = productDetails[title] || {
    category: card.dataset.category || "Skincare",
    desc: "Thoughtfully formulated daily essential designed to nourish and elevate your skincare ritual.",
    ingredients: "Botanical Extracts, Vitamin E, Hydrating Actives",
    skinType: "All skin types"
  };

  document.getElementById('modal-img').src = imgSrc;
  document.getElementById('modal-category').textContent = details.category;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-price').textContent = priceText;
  document.getElementById('modal-desc').textContent = details.desc;
  document.getElementById('modal-ingredients').textContent = details.ingredients;
  document.getElementById('modal-skin-type').textContent = details.skinType;

  // Trigger the card's existing Add to Cart button
  const cardAddBtn = card.querySelector('.buy-btn');
  const modalAddBtn = document.getElementById('modal-add-btn');
  modalAddBtn.onclick = () => {
    if (cardAddBtn) cardAddBtn.click();
    closeProductModal();
  };

  document.getElementById('product-modal').classList.add('active');
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('active');
}

function closeModalOutside(event) {
  if (event.target.id === 'product-modal') {
    closeProductModal();
  }
}

document.querySelectorAll('.container').forEach(card => {
  const img = card.querySelector('img');
  const title = card.querySelector('h3');
  if (img) img.addEventListener('click', () => openProductModal(card));
  if (title) title.addEventListener('click', () => openProductModal(card));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProductModal();
});