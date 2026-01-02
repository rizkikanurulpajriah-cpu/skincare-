// Product Data
const products = [
    {
        id: 1,
        name: "Bright Stuff Face Wash",
        price: 32000,
        category: "skincare",
        image: "face-wash.png"
    },
    {
        id: 2,
        name: "Sun Battle SPF 30",
        price: 29000,
        category: "skincare",
        image: "sunscreen.png"
    },
    {
        id: 3,
        name: "Glossy Stain - Autumn Bell",
        price: 45000,
        category: "makeup",
        image: "lip-tint.png"
    },
    {
        id: 4,
        name: "Cheek Lit Cream Blush",
        price: 38000,
        category: "makeup",
        image: "blush.png"
    },
    {
        id: 5,
        name: "Ms. Pimple Acne Gel",
        price: 24000,
        category: "skincare",
        image: "acne-gel.png"
    },
    {
        id: 6,
        name: "Daily Matte BB Cream",
        price: 35000,
        category: "makeup",
        image: "bb-cream-user.png"
    }
];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartCountElement = document.querySelector('.cart-count');
const cartIcon = document.getElementById('cartIcon');
const closeCartBtn = document.getElementById('closeCart');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const filterBtns = document.querySelectorAll('.filter-btn');

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartUI();
});

// Render Products
function renderProducts(filter) {
    productGrid.innerHTML = '';

    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="product-price">Rp ${product.price.toLocaleString()}</span>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-cart-plus"></i> Tambah
                </button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to click
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        renderProducts(filter);
    });
});

// Cart Functions
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    saveCart();

    // Open cart to show feedback
    cartOverlay.classList.add('show');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
    saveCart();
}

function updateCartUI() {
    // Update Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;

    // Update Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Keranjangmu masih kosong nih, yuk belanja!</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Rp ${item.price.toLocaleString()} x ${item.quantity}</p>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    // Update Total
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `Rp ${totalPrice.toLocaleString()}`;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// UI Interactions
cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    cartOverlay.classList.add('show');
});

closeCartBtn.addEventListener('click', () => {
    cartOverlay.classList.remove('show');
});

cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) {
        cartOverlay.classList.remove('show');
    }
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Make functions global for inline onclicks
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
