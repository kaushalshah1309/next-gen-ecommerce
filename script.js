// State
let cartCount = 0;

// Elements
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;
const cartCountEl = document.getElementById('cart-count');
const productContainer = document.getElementById('product-container');
const arModal = document.getElementById('ar-modal');
const closeArBtn = document.getElementById('close-ar');
const voiceBtn = document.getElementById('voice-btn');
const searchInput = document.getElementById('ai-search');
const toastContainer = document.getElementById('toast-container');

// Mock Data
const products = [
    {
        id: 1,
        name: "Aero X1 Running Shoes",
        category: "Footwear",
        price: 199.99,
        image: "hero.png",
        badge: "New Arrival"
    },
    {
        id: 2,
        name: "Holo Watch Pro",
        category: "Wearables",
        price: 349.99,
        image: "watch.png",
        badge: "Trending"
    },
    {
        id: 3,
        name: "Vision VR Headset",
        category: "Electronics",
        price: 499.99,
        image: "vr.png",
        badge: "Best Seller"
    },
    {
        id: 4,
        name: "Neon Step 2.0",
        category: "Footwear",
        price: 159.99,
        image: "hero.png", // reusing for demo
        badge: ""
    }
];

// Theme Management
function toggleTheme() {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update Icon
    const icon = themeToggleBtn.querySelector('ion-icon');
    icon.setAttribute('name', newTheme === 'dark' ? 'sunny-outline' : 'moon-outline');
}

// Initialize Theme
const savedTheme = localStorage.getItem('theme') || 'dark'; // defaulting to dark for premium look
htmlEl.setAttribute('data-theme', savedTheme);
if(savedTheme === 'light') {
    themeToggleBtn.querySelector('ion-icon').setAttribute('name', 'moon-outline');
}

themeToggleBtn.addEventListener('click', toggleTheme);

// Toast Notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.background = 'var(--bg-glass)';
    toast.style.backdropFilter = 'blur(10px)';
    toast.style.border = '1px solid var(--accent-color)';
    toast.style.padding = '1rem 2rem';
    toast.style.borderRadius = '50px';
    toast.style.color = 'var(--text-primary)';
    toast.style.boxShadow = 'var(--shadow-lg)';
    toast.style.transform = 'translateY(100px)';
    toast.style.opacity = '0';
    toast.style.transition = 'all 0.3s ease';
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.gap = '0.5rem';
    
    toast.innerHTML = `<ion-icon name="checkmark-circle" style="color: var(--accent-color); font-size: 1.2rem;"></ion-icon> ${message}`;
    
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    }, 10);
    
    // Remove after 3s
    setTimeout(() => {
        toast.style.transform = 'translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Cart Logic
function addToCart(productId) {
    cartCount++;
    cartCountEl.textContent = cartCount;
    
    // Animation bump
    cartCountEl.style.transform = 'scale(1.5)';
    setTimeout(() => cartCountEl.style.transform = 'scale(1)', 200);
    
    showToast('Added to cart successfully!');
}

function openAR() {
    arModal.classList.add('active');
}

closeArBtn.addEventListener('click', () => {
    arModal.classList.remove('active');
});

// Voice Search Demo
voiceBtn.addEventListener('click', () => {
    searchInput.placeholder = "Listening...";
    searchInput.style.borderColor = "var(--accent-color)";
    
    setTimeout(() => {
        searchInput.value = "Show me the latest smart watches";
        searchInput.placeholder = "Search with AI...";
        showToast('Processing voice query...');
    }, 2000);
});

// Render Products
function renderProducts() {
    productContainer.innerHTML = '';
    products.forEach(product => {
        const badgeHTML = product.badge ? `<span class="product-badge">${product.badge}</span>` : '';
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${badgeHTML}
            <div class="product-actions">
                <button class="product-action-btn" title="Add to Wishlist"><ion-icon name="heart-outline"></ion-icon></button>
                <button class="product-action-btn" title="View in AR" onclick="openAR()"><ion-icon name="cube-outline"></ion-icon></button>
                <button class="product-action-btn" title="Compare"><ion-icon name="options-outline"></ion-icon></button>
            </div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3>${product.name}</h3>
                <div style="display: flex; color: #fbbf24; font-size: 0.9rem; margin-bottom: 1rem;">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star-half"></ion-icon>
                    <span style="color: var(--text-secondary); margin-left: 0.5rem; font-size: 0.8rem;">(128 reviews)</span>
                </div>
            </div>
            <div class="product-bottom">
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productContainer.appendChild(card);
    });
}

// AR button on hero
document.querySelector('.hero-actions .btn-secondary').addEventListener('click', openAR);

// Init
renderProducts();
