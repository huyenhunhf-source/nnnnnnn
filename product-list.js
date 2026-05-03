// ============ STATE MANAGEMENT ============
let allProducts = [];
let filteredProducts = [];
let currentSort = 'newest';
let currentCategory = 'Tất cả';
let currentPriceRange = { min: 0, max: 100000000 };

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', function() {
    initProductList();
    updateCartCount();
});

/**
 * Khởi tạo dữ liệu sản phẩm từ localStorage
 */
function initProductList() {
    allProducts = JSON.parse(localStorage.getItem('products')) || [];
    filteredProducts = [...allProducts];
    renderProducts();
    updateProductCount();
}

// ============ FILTER ============
function filterByCategory(category) {
    currentCategory = category;
    
    // Update active button
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('active');
        if(item.dataset.category === category) {
            item.classList.add('active');
        }
    });
    
    applyAllFilters();
}

function filterByPrice() {
    const minPrice = parseInt(document.getElementById('priceMin').value) || 0;
    const maxPrice = parseInt(document.getElementById('priceMax').value) || 100000000;
    filterByQuickPrice(minPrice, maxPrice);
}

function filterByQuickPrice(min, max) {
    currentPriceRange = { min, max };
    applyAllFilters();
}

function applyAllFilters() {
    filteredProducts = allProducts.filter(product => {
        const categoryMatch = currentCategory === 'Tất cả' || product.category === currentCategory;
        const priceMatch = product.price >= currentPriceRange.min && product.price <= currentPriceRange.max;
        return categoryMatch && priceMatch;
    });
    
    sortProducts(currentSort);
}

// ============ SORT ============
function sortProducts(type) {
    currentSort = type;
    
    // Update active button
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    switch(type) {
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        case 'bestseller':
            filteredProducts.sort((a, b) => b.sold - a.sold);
            break;
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
    }
    
    renderProducts();
}

// ============ RENDER PRODUCTS ============
function renderProducts() {
    const productGrid = document.getElementById('productGrid');
    const emptyState = document.getElementById('emptyState');
    
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    productGrid.innerHTML = filteredProducts.map(product => {
        const discountedPrice = Math.round(product.price * (100 - product.discount) / 100);
        
        return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" onclick="goToProductDetail(${product.id})">
                    <div class="product-badge">${product.discount}%</div>
                </div>
                <div class="product-info">
                    <h3 class="product-name" onclick="goToProductDetail(${product.id})">${product.name}</h3>
                    <div class="product-rating">
                        <span class="stars">⭐ ${product.rating}</span>
                        <span class="sold">${product.sold} đã bán</span>
                    </div>
                    <div class="product-price">
                        <span class="price-discount">${discountedPrice.toLocaleString('vi-VN')}đ</span>
                        <span class="price-original">${product.price.toLocaleString('vi-VN')}đ</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn-add-cart" onclick="addToCart(${product.id})">
                            <i class="fa-light fa-basket-shopping"></i> Thêm giỏ
                        </button>
                        <button class="btn-buy-now" onclick="buyNow(${product.id})">
                            Mua ngay
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    updateProductCount();
}

function updateProductCount() {
    document.getElementById('productCount').textContent = filteredProducts.length;
}

function goToProductDetail(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

// ============ CART ACTIONS ============
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    
    let currentUser = JSON.parse(localStorage.getItem('currentuser'));
    if (!currentUser) {
        alert('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng');
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ productId, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('success', 'Thêm sản phẩm thành công!');
}

function buyNow(productId) {
    const product = allProducts.find(p => p.id === productId);
    
    let currentUser = JSON.parse(localStorage.getItem('currentuser'));
    if (!currentUser) {
        alert('Vui lòng đăng nhập để mua hàng');
        return;
    }
    
    // Lưu buy now data
    const buyNowData = [{
        productId: productId,
        quantity: 1,
        price: product.price,
        discount: product.discount
    }];
    
    localStorage.setItem('buyNowData', JSON.stringify(buyNowData));
    localStorage.removeItem('checkoutCart');
    
    window.location.href = 'checkout.html';
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.count-product-cart').textContent = count;
}

function showToast(type, message) {
    const toastContainer = document.getElementById('toast');
    const toastHTML = `
        <div class="toast toast-${type}">
            <span>${message}</span>
        </div>
    `;
    toastContainer.innerHTML += toastHTML;
    
    setTimeout(() => {
        document.querySelector('.toast').remove();
    }, 3000);
}

// ============ INITIALIZE ============
document.addEventListener('DOMContentLoaded', () => {
    initProductList();
    updateCartCount();
});
