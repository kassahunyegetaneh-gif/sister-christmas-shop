
// ==================================
// SISTER CHRISTMAS SHOP
// Complete JavaScript
// ==================================

// 1. LOAD PRODUCTS
let products = [];

try {
  products = JSON.parse(localStorage.getItem("shopProducts") || "null") || [
    {
      name: "Christmas Gift Box",
      price: 500,
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=500"
    },
    {
      name: "Fashion Handbag",
      price: 1200,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
      name: "Women's Fashion",
      price: 1500,
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
    },
    {
      name: "Luxury Shoes",
      price: 1800,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    }
  ];
} catch (error) {
  products = [];
  alert("Could not load saved products.");
}

// 2. SAVE PRODUCTS
function saveProducts() {
  try {
    localStorage.setItem("shopProducts", JSON.stringify(products));
    return true;
  } catch (error) {
    alert("Storage is full! Use a smaller image.");
    return false;
  }
}

// 3. DISPLAY PRODUCTS
function renderProducts() {
  const container = document.getElementById("products");

  if (!container) return;

  container.innerHTML = "";

  products.forEach((product, index) => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${product.price} ETB</p>

        <button onclick="addToCart(${index})">
          Add to Cart 🛒
        </button>

        <button onclick="deleteProduct(${index})">
          Delete 🗑️
        </button>
      </div>
    `;
  });
}

// 4. ADD PRODUCT
function addProduct() {
  const name = document.getElementById("product-name").value.trim();
  const price = Number(document.getElementById("product-price").value);
  const file = document.getElementById("product-image").files[0];

  if (!name || !Number.isFinite(price) || price <= 0 || !file) {
    alert("Please enter product name, price and image!");
    return;
  }

  if (!file.type.startsWith("image/")) {
    alert("Please select an image!");
    return;
  }

  if (file.size > 500 * 1024) {
    alert("Image must be smaller than 500 KB!");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(event) {
    products.push({
      name: name,
      price: price,
      image: event.target.result
    });

    if (!saveProducts()) {
      products.pop();
      return;
    }

    renderProducts();

    document.getElementById("product-name").value = "";
    document.getElementById("product-price").value = "";
    document.getElementById("product-image").value = "";

    alert("Product published successfully! 🎄");
  };

  reader.readAsDataURL(file);
}

// 5. DELETE PRODUCT
function deleteProduct(index) {
  if (!confirm("Delete this product?")) return;

  const deleted = products.splice(index, 1)[0];

  if (!saveProducts()) {
    products.splice(index, 0, deleted);
    return;
  }

  renderProducts();
}

// 6. SHOPPING CART
let cart = [];

function addToCart(index) {
  if (!products[index]) return;

  cart.push(products[index]);
  showCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  showCart();
}

function showCart() {
  const container = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");

  if (!container || !totalElement) return;

  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    container.innerHTML += `
      <div class="cart-item">
        <p>${escapeHTML(item.name)} - ${item.price} ETB</p>
        <button onclick="removeFromCart(${index})">
          Remove ❌
        </button>
      </div>
    `;
  });

  totalElement.textContent = total;
}

// 7. CHECKOUT
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  alert("Your total is " + total + " ETB. This is a demo checkout; no payment was made.");
}

// 8. POSTS
let posts = [];

try {
  posts = JSON.parse(localStorage.getItem("shopPosts") || "[]");
} catch (error) {
  posts = [];
}

// 9. CREATE POST
function createPost() {
  const input = document.getElementById("post-text");
  const text = input.value.trim();

  if (!text) {
    alert("Write something first!");
    return;
  }

  posts.unshift(text);

  try {
    localStorage.setItem("shopPosts", JSON.stringify(posts));
  } catch (error) {
    posts.shift();
    alert("Could not save post!");
    return;
  }

  input.value = "";
  renderPosts();
}

// 10. DISPLAY POSTS
function renderPosts() {
  const container = document.getElementById("posts-container");

  if (!container) return;

  container.innerHTML = "";

  posts.forEach((post, index) => {
    container.innerHTML += `
      <div class="post-card">
        <p>${escapeHTML(post)}</p>
        <button onclick="deletePost(${index})">
          Delete 🗑️
        </button>
      </div>
    `;
  });
}

// 11. DELETE POST
function deletePost(index) {
  if (!confirm("Delete this post?")) return;

  const deleted = posts.splice(index, 1)[0];

  try {
    localStorage.setItem("shopPosts", JSON.stringify(posts));
  } catch (error) {
    posts.splice(index, 0, deleted);
    alert("Could not update posts!");
    return;
  }

  renderPosts();
}

// 12. HTML SECURITY
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// 13. START WEBSITE
if (document.getElementById("products")) {
  renderProducts();
}

if (document.getElementById("posts-container")) {
  renderPosts();
}

if (document.getElementById("cart-items")) {
  showCart();
}