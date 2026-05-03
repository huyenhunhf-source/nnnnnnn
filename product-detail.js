// ============ PRODUCT DETAIL PAGE LOGIC ============

const PRODUCTS_STORAGE_KEY = 'products';
let currentProduct = null;

// ============ UTILITY FUNCTIONS ============

/**
 * Format tiền VND
 */
function formatVND(price) {
    return new Intl.NumberFormat('vi-VN', { 
        style: 'currency', 
        currency: 'VND' 
    }).format(price);
}

/**
 * Hiển thị toast notification
 */
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };

    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icons[type]}"></i>
        </div>
        <div class="toast-body">
            <h3 class="toast-title">${type.charAt(0).toUpperCase() + type.slice(1)}</h3>
            <p class="toast-msg">${message}</p>
        </div>
        <div class="toast-close">
            <i class="fa-solid fa-circle-xmark"></i>
        </div>
    `;

    toastContainer.appendChild(toast);

    // Tự động xóa sau 3 giây
    setTimeout(() => {
        toast.remove();
    }, 3000);

    // Xóa khi click vào nút close
    toast.querySelector('.toast-close')?.addEventListener('click', () => {
        toast.remove();
    });
}

// ============ PRODUCT LOADING & RENDERING ============

/**
 * Lấy sản phẩm từ URL parameter
 */
function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id')) || null;
}

/**
 * Lấy sản phẩm từ localStorage theo ID
 */
function getProductById(productId) {
    const productsData = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!productsData) return null;

    const products = JSON.parse(productsData);
    return products.find(p => p.id === productId) || null;
}

/**
 * Render thông tin sản phẩm lên trang
 */
function renderProductDetail(product) {
    if (!product) {
        console.error('Sản phẩm không tìm thấy');
        return;
    }

    currentProduct = product;

    // Ảnh sản phẩm
    const mainImg = document.getElementById('mainImg');
    const thumb1 = document.getElementById('thumb1');
    if (mainImg) mainImg.src = product.img;
    if (thumb1) thumb1.src = product.img;

    // Tiêu đề
    const productTitle = document.getElementById('productTitle');
    if (productTitle) productTitle.innerText = product.title;

    // Breadcrumb
    const breadcrumb = document.getElementById('breadcrumb-product');
    if (breadcrumb) breadcrumb.innerText = product.title;

    // Mô tả
    const description = document.getElementById('fullDescription');
    if (description) description.innerText = product.description;

    // Thống kê
    const soldCount = document.getElementById('soldCount');
    if (soldCount) soldCount.innerText = `| ${(product.sold || 0).toLocaleString()} đã bán`;

    const ratingValue = document.getElementById('ratingValue');
    if (ratingValue) ratingValue.innerText = product.rating || 4.9;

    const reviewCount = document.getElementById('reviewCount');
    if (reviewCount) reviewCount.innerText = `${Math.round((product.rating || 4.9) * 50)} đánh giá`;

    // Giá
    const priceDiscount = Math.round(product.price * (100 - product.discount) / 100);
    const priceNow = document.getElementById('priceNow');
    if (priceNow) priceNow.innerText = formatVND(priceDiscount);

    const priceOld = document.getElementById('priceOld');
    if (priceOld) priceOld.innerText = formatVND(product.price);

    const discountBadge = document.getElementById('discountBadge');
    if (discountBadge) discountBadge.innerText = `-${product.discount}%`;
}

// ============ QUANTITY CONTROL ============

/**
 * Tăng số lượng
 */
function increaseQty() {
    const qty = document.getElementById('quantity');
    if (qty) {
        qty.value = parseInt(qty.value) + 1;
    }
}

/**
 * Giảm số lượng
 */
function decreaseQty() {
    const qty = document.getElementById('quantity');
    if (qty && qty.value > 1) {
        qty.value = parseInt(qty.value) - 1;
    }
}

// ============ CART FUNCTIONS ============

/**
 * Thêm sản phẩm vào giỏ hàng
 */
function handleAddToCart() {
    if (!currentProduct) {
        showToast('Sản phẩm không tìm thấy', 'error');
        return;
    }

    const quantity = parseInt(document.getElementById('quantity')?.value) || 1;

    // Thêm vào giỏ
    addToCart({
        id: currentProduct.id,
        title: currentProduct.title,
        price: currentProduct.price,
        discount: currentProduct.discount,
        img: currentProduct.img,
        variants: currentProduct.variants || []
    }, quantity);

    // Cập nhật UI
    updateCartUI();

    // Hiển thị thông báo
    showToast('✓ Đã thêm vào giỏ hàng!', 'success');

    // Reset số lượng
    document.getElementById('quantity').value = 1;
}

/**
 * Xử lý nút "Mua ngay"
 */
function handleBuyNow() {
    if (!currentProduct) {
        showToast('Sản phẩm không tìm thấy', 'error');
        return;
    }

    const quantity = parseInt(document.getElementById('quantity')?.value) || 1;
    const priceDiscount = Math.round(currentProduct.price * (100 - currentProduct.discount) / 100);
    const totalPrice = priceDiscount * quantity;

    // Tạo modal xác nhận
    const modalContent = `
        <div class="p-6">
            <div class="flex justify-between items-center mb-4 border-b pb-3">
                <h3 class="text-xl font-bold text-gray-800">Xác nhận mua ngay</h3>
                <button onclick="document.getElementById('cartModal').classList.add('hidden')" 
                        class="text-gray-500 hover:text-red-500">
                    <i class="fa-solid fa-xmark text-xl"></i>
                </button>
            </div>
            
            <div class="flex gap-4 mb-4 border-b pb-4">
                <img src="${currentProduct.img}" alt="${currentProduct.title}" 
                     class="w-24 h-24 object-cover rounded-md border">
                <div class="flex flex-col justify-center">
                    <h4 class="font-semibold text-lg text-gray-800">${currentProduct.title}</h4>
                    <div class="text-gray-600 mt-1">Số lượng: <span class="font-bold text-black">${quantity}</span></div>
                    <p class="text-[#ff5722] font-bold text-lg mt-1">${formatVND(priceDiscount)}</p>
                </div>
            </div>
            
            <div class="flex justify-between items-center mb-6">
                <span class="font-bold text-lg text-gray-700">Tổng thanh toán:</span>
                <span class="font-bold text-2xl text-[#ff5722]">${formatVND(totalPrice)}</span>
            </div>
            
            <button class="w-full bg-[#ff5722] text-white py-3 rounded-lg font-bold text-lg hover:bg-[#e64a19] transition-colors" 
                    onclick="proceedToBuyNow()">
                TIẾN HÀNH THANH TOÁN
            </button>
        </div>
    `;

    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        const bgWhite = cartModal.querySelector('.bg-white');
        if (bgWhite) bgWhite.innerHTML = modalContent;
        cartModal.classList.remove('hidden');
    }
}

/**
 * Xử lý thanh toán "Mua ngay"
 */
function proceedToBuyNow() {
    const quantity = parseInt(document.getElementById('quantity')?.value) || 1;

    // Thêm vào giỏ
    addToCart({
        id: currentProduct.id,
        title: currentProduct.title,
        price: currentProduct.price,
        discount: currentProduct.discount,
        img: currentProduct.img,
        variants: currentProduct.variants || []
    }, quantity);

    // Đóng modal
    const cartModal = document.getElementById('cartModal');
    if (cartModal) cartModal.classList.add('hidden');

    // Chuyển hướng đến checkout
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 300);
}

// ============ INITIALIZATION ============

/**
 * Khởi tạo khi DOM sẵn sàng
 */
document.addEventListener('DOMContentLoaded', function() {
    // Lấy ID sản phẩm từ URL
    const productId = getProductIdFromUrl();
    if (!productId) {
        showToast('Sản phẩm không tìm thấy', 'error');
        return;
    }

    // Lấy dữ liệu sản phẩm
    const product = getProductById(productId);
    if (!product) {
        showToast('Sản phẩm không tồn tại', 'error');
        return;
    }

    // Render sản phẩm
    renderProductDetail(product);

    // Gắn event listeners
    const addCartBtn = document.getElementById('addCartBtn');
    if (addCartBtn) {
        addCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            handleAddToCart();
        });
    }

    const buyNowBtn = document.getElementById('buyNowBtn');
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            handleBuyNow();
        });
    }

    // Cập nhật giỏ hàng
    updateCartUI();
});

// ============ EXPORT TO WINDOW ============
window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.handleAddToCart = handleAddToCart;
window.handleBuyNow = handleBuyNow;
window.proceedToBuyNow = proceedToBuyNow;
window.showToast = showToast;