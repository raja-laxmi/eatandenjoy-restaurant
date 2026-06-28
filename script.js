const menuItems = {
  'chicken-biryani': {
    title: 'Chicken Biryani',
    description: 'Tender chicken, fluffy basmati rice, caramelized onions, saffron aroma, and a rich blend of Hyderabad spices.',
    price: '₹399',
    image: 'chickenbiryani.webp',
    rating: 4.9
  },
  'mutton-biryani': {
    title: 'Mutton Biryani',
    description: 'Slow-cooked mutton layered over fragrant rice with mint, coriander, and a bold spice profile.',
    price: '₹499',
    image: 'muttonbiryani.webp',
    rating: 4.8
  },
  'chicken-kebab': {
    title: 'Chicken Kebab',
    description: 'Char-grilled kebabs with a smoky exterior, soft interior, and a warm tandoori spice finish.',
    price: '₹299',
    image: 'chickenkebab.webp',
    rating: 4.7
  },
  'mutton-kola': {
    title: 'Mutton Kola Urundai',
    description: 'Spiced mutton meatballs simmered in rich curry and served with fragrant biryani rice.',
    price: '₹249',
    image: 'muttonkola.webp',
    rating: 4.9
  },
  'apricot-delight': {
    title: 'Apricot Delight',
    description: 'Sweet apricot medley with creamy textures, a perfect finish for your meal.',
    price: '₹199',
    image: 'apricot.webp',
    rating: 5.0
  }
};

const menuItems_elements = document.querySelectorAll('.menu-item');
const modal = document.getElementById('menu-modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalRating = document.getElementById('modal-rating');
const modalPrice = document.getElementById('modal-price');
const modalClose = document.getElementById('modal-close');
const tableType = document.getElementById('table-type');
const seatCountRow = document.getElementById('seat-count-row');
const seatCount = document.getElementById('seat-count');
const totalPrice = document.getElementById('total-price');
const reservationForm = document.getElementById('reservation-form');

menuItems_elements.forEach((item) => {
  const itemData = menuItems[item.dataset.key];

  item.addEventListener('click', () => {
    if (!itemData) return;
    modalImage.src = itemData.image;
    modalImage.alt = itemData.title;
    modalTitle.textContent = itemData.title;
    modalDescription.textContent = itemData.description;
    modalRating.innerHTML = `★★★★★ <span>${itemData.rating}</span>`;
    modalPrice.textContent = itemData.price;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});

function calculateReservationPrice() {
  if (!tableType || !totalPrice) return;
  const type = tableType.value;
  let price = 0;
  if (type === 'window-seat') {
    price = 499;
  } else if (type === 'family-4') {
    price = 699;
  } else if (type === 'jumbo-family') {
    price = 1499;
  } else if (type === 'family-section') {
    const seats = seatCount ? Number(seatCount.value) || 1 : 1;
    price = 299 * seats;
  }
  totalPrice.textContent = `₹${price}`;
}

function updateSeatCountVisibility() {
  if (!seatCountRow || !tableType) return;
  const isFamilySection = tableType.value === 'family-section';
  seatCountRow.hidden = !isFamilySection;
  if (!isFamilySection && seatCount) {
    seatCount.value = 1;
  }
}

if (tableType) {
  tableType.addEventListener('change', () => {
    updateSeatCountVisibility();
    calculateReservationPrice();
  });
}

if (seatCount) {
  seatCount.addEventListener('input', calculateReservationPrice);
}

if (reservationForm) {
  reservationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(reservationForm);
    const name = formData.get('name') || 'Guest';
    const typeLabel = tableType ? tableType.options[tableType.selectedIndex]?.text || 'selected table' : 'selected table';
    calculateReservationPrice();
    const total = totalPrice ? totalPrice.textContent : '₹0';
    alert(`Thanks for seat booking, ${name}! Your reservation is confirmed for ${typeLabel}. Total price is ${total}.`);
    reservationForm.reset();
    updateSeatCountVisibility();
    if (totalPrice) totalPrice.textContent = '₹0';
  });
}

function createFoodImage(title, baseColor, accentColor) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <rect width="480" height="320" rx="32" fill="#140b06" />
      <circle cx="240" cy="160" r="120" fill="${baseColor}" />
      <circle cx="240" cy="160" r="78" fill="#f5d58b" />
      <rect x="132" y="170" width="216" height="18" rx="9" fill="${accentColor}" />
      <circle cx="176" cy="188" r="18" fill="#f0a14c" />
      <circle cx="304" cy="188" r="18" fill="#f0a14c" />
      <text x="50%" y="292" text-anchor="middle" font-family="Segoe UI, Arial" font-size="24" fill="#fff6df">${title}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
