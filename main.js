// ----- Linked List Implementation -----
class ProductNode {
  constructor(product) {
    this.product = product;
    this.next = null;
  }
}

class ProductLinkedList {
  constructor() {
    this.head = null;
  }
  add(product) {
    const node = new ProductNode(product);
    if (!this.head) {
      this.head = node;
    } else {
      let curr = this.head;
      while (curr.next) curr = curr.next;
      curr.next = node;
    }
  }
  findById(id) {
    let curr = this.head;
    while (curr) {
      if (curr.product.id === id) return curr.product;
      curr = curr.next;
    }
    return null;
  }
  filter(fn) {
    let curr = this.head;
    const result = [];
    while (curr) {
      if (fn(curr.product)) result.push(curr.product);
      curr = curr.next;
    }
    return result;
  }
  map(fn) {
    let curr = this.head;
    const result = [];
    while (curr) {
      result.push(fn(curr.product));
      curr = curr.next;
    }
    return result;
  }
}

// ----- Mock Data as Linked List -----
const PRODUCTS = new ProductLinkedList();
[
  // Home page products
  {
    id: 1,
    title: "Long-sleeve Maxi Dress",
    desc: "Soft and elegant for all seasons.",
    price: 106.00,
    image: "Assets/Images/long-dress.jpg",
    category: "Dress"
  },
  {
    id: 2,
    title: "Oxford Shoes",
    desc: "Classic leather shoes for men.",
    price: 119.00,
    image: "Assets/Images/oxford-shoes.jpg",
    category: "Shoes"
  },
  {
    id: 3,
    title: "Fashion Blazer",
    desc: "Tailored fit for style & comfort.",
    price: 158.00,
    image: "Assets/Images/blazer.jpg",
    category: "Blazer"
  },
  {
    id: 4,
    title: "Analog Watch",
    desc: "Water-resistant, minimal design.",
    price: 75.00,
    image: "Assets/Images/Watch.jpg",
    category: "Accessories"
  },
  {
    id: 5,
    title: "Tote Bag",
    desc: "Spacious and durable canvas bag.",
    price: 34.00,
    image: "Assets/Images/tote-bag.jpg",
    category: "Accessories"
  },
  {
    id: 6,
    title: "Shorts",
    desc: "Lightweight and comfortable.",
    price: 43.00,
    image: "Assets/Images/shorts.jpg",
    category: "Shoes"
  },
  {
    id: 7,
    title: "Jacket",
    desc: "Warm, windproof and cozy.",
    price: 96.00,
    image: "Assets/Images/jacket.jpg",
    category: "Blazer"
  },
  {
    id: 8,
    title: "Backpack",
    desc: "Perfect for travelers & hikers.",
    price: 65.00,
    image: "Assets/Images/bag.jpg",
    category: "Accessories"
  },
  // Shop page - Winter Collection
  {
    id: 101,
    title: "Wool Blend Coat",
    desc: "Cozy coats, warm knits, and seasonal essentials.",
    price: 129.00,
    image: "Assets/Images/wool.jpg",
    category: "Winter"
  },
  {
    id: 102,
    title: "Chunky Knit Sweater",
    desc: "Cozy coats, warm knits, and seasonal essentials.",
    price: 69.00,
    image: "Assets/Images/sweater.jpg",
    category: "Winter"
  },
  {
    id: 103,
    title: "Puffer Jacket",
    desc: "Cozy coats, warm knits, and seasonal essentials.",
    price: 99.00,
    image: "Assets/Images/puffer.jpg",
    category: "Winter"
  },
  {
    id: 104,
    title: "Wool Scarf",
    desc: "Cozy coats, warm knits, and seasonal essentials.",
    price: 29.00,
    image: "Assets/Images/scarf.jpg",
    category: "Winter"
  },
  // Shop page - Summer Collection
  {
    id: 201,
    title: "Linen Shirt",
    desc: "Lightweight layers, swimwear, and summer accessories.",
    price: 49.00,
    image: "Assets/Images/linen.jpg",
    category: "Summer"
  },
  {
    id: 202,
    title: "Casual Shorts",
    desc: "Lightweight layers, swimwear, and summer accessories.",
    price: 39.00,
    image: "Assets/Images/casual.jpg",
    category: "Summer"
  },
  {
    id: 203,
    title: "Leather Sandals",
    desc: "Lightweight layers, swimwear, and summer accessories.",
    price: 59.00,
    image: "Assets/Images/sandal.jpg",
    category: "Summer"
  },
  {
    id: 204,
    title: "Classic Sunglasses",
    desc: "Lightweight layers, swimwear, and summer accessories.",
    price: 79.00,
    image: "Assets/Images/glasses7.jpg",
    category: "Summer"
  }
].forEach(p => PRODUCTS.add(p));

// ----- State -----
let cart = {};
let filterCategory = 'All';
let searchTerm = '';

// ----- Currency Support -----
const CURRENCY_RATES = {
  usd: {name: 'USD', symbol: '$', rate: 1},
  eur: {name: 'EUR', symbol: '€', rate: 0.93},
  gbp: {name: 'GBP', symbol: '£', rate: 0.81},
  inr: {name: 'INR', symbol: '₹', rate: 83}
};
let currentCurrency = 'usd';

function convertPrice(priceUSD) {
  const {rate} = CURRENCY_RATES[currentCurrency];
  if (currentCurrency === 'inr') {
    return Math.round(priceUSD * rate); // Indian rupee: no fraction for simplicity
  }
  return priceUSD * rate;
}
function displayPrice(priceUSD) {
  const {symbol} = CURRENCY_RATES[currentCurrency];
  let price = convertPrice(priceUSD);
  return currentCurrency === 'inr'
    ? `${symbol}${price}`
    : `${symbol}${price.toFixed(2)}`;
}

// ----- Utils -----
// ----- DOM Selectors -----
const productsContainer = document.getElementById('products');
const cartSidebar = document.getElementById('cart-sidebar');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const currencySelect = document.getElementById('currency-select');

// Search Elements
const searchBtn = document.getElementById('search-btn');
const searchOverlay = document.getElementById('search-overlay');
const closeSearchBtn = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');
const searchSubmit = document.getElementById('search-submit');
const searchResults = document.getElementById('search-results');

// ----- Dynamic DOM Rendering (replacing .formatPrice) -----
function renderProducts() {
  let filtered = PRODUCTS.filter(p => (filterCategory === 'All' || p.category === filterCategory) &&
    (searchTerm === '' || p.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  productsContainer.innerHTML = filtered.map(prod => `
    <div class="product-card">
      <div class="product-image">
        <img src="${prod.image}" alt="${prod.title}">
      </div>
      <div class="product-info">
        <div class="product-title">${prod.title}</div>
        <div class="product-desc">${prod.desc}</div>
        <div class="product-price">${displayPrice(prod.price)}</div>
        <button class="add-to-cart" onclick="addToCart(${prod.id})">Add to cart</button>
      </div>
    </div>
  `).join('');
}

function renderCart() {
  let items = Object.values(cart);
  if (items.length === 0) {
    cartItemsContainer.innerHTML = '<div style="color:#7e8aa3;">Cart is empty.</div>';
    cartTotal.innerText = displayPrice(0);
    return;
  }
  let total = 0;
  cartItemsContainer.innerHTML = items.map(item => {
    total += item.qty * item.price;
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-price">${displayPrice(item.price)}</div>
          <div class="cart-item-qty">
            <button onclick="changeCartQty(${item.id},-1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeCartQty(${item.id},1)">+</button>
            <button style="color:#c91a1a;margin-left:7px;font-size:0.95em;" onclick="removeFromCart(${item.id})">&times;</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  cartTotal.innerText = displayPrice(total);
}

// Currency change event
if (currencySelect) {
  currencySelect.value = currentCurrency;
  currencySelect.addEventListener('change', function() {
    currentCurrency = this.value;
    renderProducts();
    renderCart();
  });
}

// ----- Cart Actions -----
window.addToCart = function(id) {
  let prod = PRODUCTS.findById(id);
  if (!prod) return;
  if (!cart[id]) {
    cart[id] = { ...prod, qty: 1 };
  } else {
    cart[id].qty++;
  }
  renderCart();
  openCart();
};

window.changeCartQty = function(id, change) {
  if (!cart[id]) return;
  cart[id].qty += change;
  if (cart[id].qty <= 0) delete cart[id];
  renderCart();
};

// Delegated handler for static .add-to-cart buttons that may exist on pages like shop.html
document.addEventListener('click', function(e) {
  const btn = e.target.closest && e.target.closest('.add-to-cart');
  if (!btn) return;
  // If the button has an onclick that calls addToCart with an ID, the existing handler will run.
  // Otherwise, try to read data attributes to construct a product on the fly.
  const idAttr = btn.getAttribute('data-id');
  if (idAttr) {
    const id = parseInt(idAttr, 10);
    if (!isNaN(id)) return addToCart(id);
  }

  // Build a temporary product object from data attributes
  const title = btn.getAttribute('data-title') || btn.closest('.product')?.querySelector('.product-title')?.innerText || '';
  const priceAttr = btn.getAttribute('data-price') || btn.closest('.product')?.querySelector('.product-price')?.innerText;
  let price = 0;
  if (priceAttr) {
    // strip currency symbols and non-numeric
    const cleaned = priceAttr.replace(/[^0-9\.]/g, '');
    price = parseFloat(cleaned) || 0;
  }
  const image = btn.getAttribute('data-image') || btn.closest('.product')?.querySelector('img')?.getAttribute('src') || '';

  // Only add if title and price are present and price > 0
  if (!title || !price || price <= 0) return;

  // Create a synthetic id to avoid clashes (use timestamp)
  const syntheticId = Date.now();
  const tempProduct = { id: syntheticId, title, desc: '', price, image };

  // Add to PRODUCTS list so other code can find it if needed
  try {
    PRODUCTS.add(tempProduct);
  } catch (err) {
    // ignore - linked list may not accept duplicates gracefully in some edge cases
  }

  addToCart(syntheticId);
});

window.removeFromCart = function(id) {
  delete cart[id];
  renderCart();
};

window.clearCart = function() {
  cart = {};
  renderCart();
};

document.addEventListener('DOMContentLoaded', function() {
  var clearBtn = document.getElementById('clear-cart-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', window.clearCart);
  }
});

// ----- Sidebar/Modal Logic -----
function openCart() {
  cartSidebar.classList.add('open');
}
function closeCart() {
  cartSidebar.classList.remove('open');
}
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
window.onclick = function(e) {
  if (e.target === cartSidebar) closeCart();
  if (e.target === searchOverlay) closeSearch();
};

// Search Functions
function openSearch() {
  searchOverlay.classList.add('active');
  searchInput.focus();
}

function closeSearch() {
  searchOverlay.classList.remove('active');
  searchInput.value = '';
  searchResults.innerHTML = '';
}

function performSearch() {
  const query = searchInput.value.toLowerCase().trim();
  if (!query) {
    searchResults.innerHTML = '';
    return;
  }

  const results = PRODUCTS.filter(product => 
    product.title.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query) ||
    product.desc.toLowerCase().includes(query)
  );

  if (results.length === 0) {
    searchResults.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">No products found</p>';
    return;
  }

  searchResults.innerHTML = results.map(prod => `
    <div class="product-card" style="margin-bottom: 15px;">
      <div class="product-image">
        <img src="${prod.image}" alt="${prod.title}">
      </div>
      <div class="product-info">
        <div class="product-title">${prod.title}</div>
        <div class="product-desc">${prod.desc}</div>
        <div class="product-price">${displayPrice(prod.price)}</div>
        <button class="add-to-cart" onclick="addToCart(${prod.id}); closeSearch();">Add to cart</button>
      </div>
    </div>
  `).join('');
}

// Search Event Listeners
searchBtn.addEventListener('click', openSearch);
closeSearchBtn.addEventListener('click', closeSearch);
searchSubmit.addEventListener('click', performSearch);

searchInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    performSearch();
  }
});

// Close search overlay with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
    closeSearch();
  }
});

// ----- Season Switching Logic -----
document.addEventListener('DOMContentLoaded', function() {
  const seasonTabs = document.querySelectorAll('.season-tab');
  const seasonContents = document.querySelectorAll('.season-content');

  seasonTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs and contents
      seasonTabs.forEach(t => t.classList.remove('active'));
      seasonContents.forEach(c => c.classList.remove('active'));

      // Add active class to clicked tab and corresponding content
      tab.classList.add('active');
      // support both data-season and data-target attributes and IDs
      const season = tab.getAttribute('data-season') || tab.getAttribute('data-target');
      if (!season) return;
      const contentEl = document.querySelector(`.${season}-content`) || document.getElementById(season) || document.querySelector(`.${season}`);
      if (contentEl) contentEl.classList.add('active');
    });
  });
});

// ----- Optionally: Category Filter & Search -----
// Add filter and search bar above product grid
document.addEventListener('DOMContentLoaded', function() {
  // Create filter+search bar only on pages that have a product list and products container
  const productList = document.querySelector('.product-list');
  if (productList && productsContainer) {
    const filterBar = document.createElement('div');
    filterBar.className = 'filter-bar';
    filterBar.style = 'max-width:1200px;margin:0 auto 21px auto;display:flex;justify-content:space-between;align-items:center;gap:12px;';
    const catSel = document.createElement('select');
    catSel.style = 'padding:6px 13px;border-radius:7px;border:1px solid #ddeaf2;background:#fff;font-size:0.98rem;';
    // Always show 'All', 'Winter', and 'Summer' first, then other categories
    const allCategories = [...new Set(PRODUCTS.map(p => p.category))];
    const baseCats = ['All', 'Winter', 'Summer'];
    const extraCats = allCategories.filter(c => !baseCats.includes(c));
    catSel.innerHTML = baseCats.map(c => `<option>${c}</option>`).join('') + extraCats.map(c => `<option>${c}</option>`).join('');
    catSel.value = filterCategory;
    catSel.onchange = function() { filterCategory = this.value; renderProducts(); };
    const searchInp = document.createElement('input');
    searchInp.type = 'search';
    searchInp.placeholder = 'Search products...';
    searchInp.style = 'padding:6px 15px;border-radius:7px;border:1px solid #ddeaf2;width:210px;max-width:60vw;';
    searchInp.oninput = function() { searchTerm = this.value; renderProducts(); };
    filterBar.append(catSel, searchInp);
    productList.insertBefore(filterBar, productsContainer);
    renderProducts();
    renderCart();
  } else {
    // If no product list, just render cart so cart UI is available on pages like shop/feedback
    renderCart();
  }
});
