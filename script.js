const products = [
  { id: 1, name: "Shoes", price: 1000, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/download (7).jfif" },
  { id: 2, name: "Watch", price: 1500, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/download.jfif" },
  { id: 3, name: "Bag", price: 800, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/download (1).jfif" },
  { id: 4, name: "T-Shirt", price: 500, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/download.webp" },
  { id: 5, name: "Jeans", price: 1200, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/images.jfif" },
  { id: 6, name: "Headphones", price: 2000, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/download (2).jfif" },
  { id: 7, name: "Mobile", price: 15000, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/download (3).jfif" },
  { id: 8, name: "Laptop", price: 50000, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/download (4).jfif" },
  { id: 9, name: "Sunglasses", price: 700, image: "C:/Users/jahnavireddy123/OneDrive/Pictures/download (5).jfif" },
  { id: 10, name: "Backpack", price: 900, image: "C:/Users/jahnavireddy123/OneDrive/Pictures//download (6).jfif" }
];

let cart = [];

// 🔹 Display Products
function showProducts() {
  const container = document.getElementById("product-container");
  container.innerHTML = "";

  products.forEach(product => {
    container.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Price: ₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

// 🔹 Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// 🔹 Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// 🔹 Update Cart
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const total = document.getElementById("total");
  const count = document.getElementById("cart-count");

  cartItems.innerHTML = "";
  let sum = 0;

  cart.forEach((item, index) => {
    sum += item.price;

    cartItems.innerHTML += `
      <div class="cart-item">
        ${item.name} - ₹${item.price}
        <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  total.innerText = sum;
  count.innerText = cart.length;
}

// 🔹 Load Products on Page Load
showProducts();