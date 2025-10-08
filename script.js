// Dummy product data
const allProducts = [
  {id:1, name:"Bluetooth Headphones", price:1499, category:"electronics", img:"https://hammeronline.in/cdn/shop/files/Bash_2.0_Bluetooth_Headphones.webp?v=1726899059"},
  {id:2, name:"T-Shirt", price:499, category:"clothing", img:"https://d2fy0k1bcbbnwr.cloudfront.net/Designs_Inners_and_Outers/Tshirts/Men/tshirt_hs_men_pat_d48_o.jpg"},
  {id:3, name:"Programming Book", price:899, category:"books", img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRFCExA4YK2o-opbqM1Z5AwhEKXiUQieSdTAPEGlkXAQR_LwCCJ6yXl8zqyci8RD72E-SEZHo0P4sZE5IuLdUDecuy2dMO2rCig7knYrpAH-_1jY3qOmiMI&usqp=CAc"},
  {id:4, name:"Smartphone", price:8999, category:"electronics", img:"https://cdn.mos.cms.futurecdn.net/eX6Rte42SVcQ6hYNiRAXx5.jpg"},
  {id:5, name:"Jeans", price:1199, category:"clothing", img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRaYQdFGffcbT68oBByiEzpgTMNFeHtPU6FMpVgN7eHcYAinJCIFxY2Ic7dXyJOema_Fmx1r4pYO8ZiRh3WEouaSctv_dZ62ZnTnhVJmfuFOcm0Yf2mw-bAFTm6-_tf5_Jt8U0TVHEJ&usqp=CAc"},
  {id:6, name:"Mystery Novel", price:399, category:"books", img:"https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1689018391-91BbLCJOruL.jpg?crop=1xw:1xh;center,top&resize=980:*"},
  {id:7, name:"Laptop", price:34999, category:"electronics", img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQRBuYRkjMy8cz7xbL6HwwpHd1PHd5zC3eUqWiEmVSMhe7-pCYoCE53x9AMzOj31eLDXeCygkpqCLSCvsIObrOnBqgSa6ZEUYvQeqM6_mTp_W2bHJhBJUYgDhI&usqp=CAc"},
  {id:8, name:"Jacket", price:1799, category:"clothing", img:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSoQ61Nw0EfowBeJCVuxEhRhX6z5d5u35ELztV1-2FRNcr11ONZu9-1V5zmHIu5cxqfg9ryJ1brgWp4OJlxhlvEUo8k2YEDr1PBy6HZrNwrA3FPW4HinxWe8gkX2P3f9pHMB5YF6V8&usqp=CAc"},
  {id:9, name:"Classic Literature", price:299, category:"books", img:"https://www.thoughtco.com/thmb/EXhwErDo3ncrGBNyHGuPB2bOekQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/3587804365_fa15d9f0e7_o-5c39394fc9e77c0001570010.jpg"}
];

// State
let products = [...allProducts];
let cart = [];
let currentCategory = "all";

// DOM refs
const productList = document.getElementById('product-list');
const cartButton = document.getElementById('cart-button');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const checkoutButton = document.getElementById('checkout');
const checkoutMsg = document.getElementById('checkout-msg');

// Render Functions
function renderProducts(list) {
  productList.innerHTML = '';
  if(list.length === 0) {
    productList.innerHTML = '<p>No products found.</p>';
    return;
  }
  list.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
      <img src="${prod.img}" alt="${prod.name}">
      <h3>${prod.name}</h3>
      <p class="price">₹${prod.price}</p>
      <button onclick="addToCart(${prod.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}
window.addToCart = function(id) {
  const prod = allProducts.find(p => p.id === id);
  const cartProd = cart.find(p => p.id === id);
  if(cartProd) {
    cartProd.qty += 1;
  } else {
    cart.push({...prod, qty:1});
  }
  renderCartCount();
}
function renderCartCount() {
  let sum = cart.reduce((a, b) => a + b.qty, 0);
  cartCount.textContent = sum;
}
function renderCart() {
  cartItems.innerHTML = '';
  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
    checkoutButton.style.display = 'none';
    return;
  }
  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <span class="cart-title">${item.name}</span>
      <span>₹${item.price} x ${item.qty}</span>
      <button onclick="removeFromCart(${item.id})">🗑️</button>
    `;
    cartItems.appendChild(row);
  });
  checkoutButton.style.display = 'inline-block';
}
window.removeFromCart = function(id) {
  cart = cart.filter(x => x.id !== id);
  renderCart();
  renderCartCount();
}

// Filtering/Sorting
function applyFilters() {
  let filtered = [...allProducts];
  let searchVal = document.getElementById('search').value.toLowerCase();
  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }
  let minP = parseInt(document.getElementById('min-price').value) || 0;
  let maxP = parseInt(document.getElementById('max-price').value) || 999999;
  filtered = filtered.filter(p => p.price >= minP && p.price <= maxP);
  if (searchVal) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(searchVal));
  }
  let sortVal = document.getElementById('sort').value;
  if(sortVal === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortVal === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortVal === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortVal === "name-desc") {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  }
  renderProducts(filtered);
}

// Event Listeners
document.querySelectorAll('.category').forEach(btn => {
  btn.onclick = () => {
    currentCategory = btn.getAttribute('data-category');
    applyFilters();
  }
});
document.getElementById('search').oninput = applyFilters;
document.getElementById('sort').onchange = applyFilters;
document.getElementById('apply-filter').onclick = applyFilters;

cartButton.onclick = () => {
  renderCart();
  cartModal.style.display = 'block';
  checkoutMsg.innerHTML = '';
};
closeCart.onclick = () => { cartModal.style.display = 'none'; };
window.onclick = function(event) {
  if (event.target == cartModal) cartModal.style.display = "none";
}
checkoutButton.onclick = () => {
  cart = [];
  renderCart();
  renderCartCount();
  checkoutMsg.innerHTML = "Thank you for your purchase!";
};

// Initial rendering
renderProducts(allProducts);
renderCartCount();
