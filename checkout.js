const PHIVANCHUYEN = 30000;
let priceFinal = document.getElementById("checkout-cart-price-final");
let checkoutData = {
    items: [],
    total: 0,
    shippingInfo: {}
};

function initCheckout() {
    // Lấy dữ liệu từ buyNowData hoặc cart
    let items = JSON.parse(localStorage.getItem('buyNowData'));
    
    if (!items) {
        const cart = CartService.getCart();
        const products = JSON.parse(localStorage.getItem('products')) || [];
        
        items = cart.map(cartItem => {
            const product = products.find(p => p.id === cartItem.productId);
            return {
                productId: cartItem.productId,
                quantity: cartItem.quantity,
                name: product.name,
                price: product.price,
                discount: product.discount,
                image: product.image
            };
        });
    }
    
    checkoutData.items = items;
    checkoutData.total = calculateTotal();
    renderCheckoutItems();
    loadUserInfo();
}

function calculateTotal() {
    let total = 0;
    checkoutData.items.forEach(item => {
        const discountedPrice = Math.round(item.price * (100 - item.discount) / 100);
        total += discountedPrice * item.quantity;
    });
    return total;
}

function renderCheckoutItems() {
    const listOrder = document.getElementById('list-order-checkout');
    
    listOrder.innerHTML = checkoutData.items.map(item => {
        const discountedPrice = Math.round(item.price * (100 - item.discount) / 100);
        return `
            <div class="bill-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="bill-item-info">
                    <p class="bill-item-name">${item.name}</p>
                    <p class="bill-item-qty">x${item.quantity}</p>
                </div>
                <div class="bill-item-price">
                    ${(discountedPrice * item.quantity).toLocaleString('vi-VN')}đ
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById('checkout-cart-price-final').textContent = 
        checkoutData.total.toLocaleString('vi-VN') + 'đ';
}

function loadUserInfo() {
    const currentUser = JSON.parse(localStorage.getItem('currentuser'));
    if (currentUser) {
        document.getElementById('tennguoinhan').value = currentUser.name || '';
        document.getElementById('sdtnhan').value = currentUser.phone || '';
        document.getElementById('diachinhan').value = currentUser.address || '';
    }
}

function completeCheckout() {
    const name = document.getElementById('tennguoinhan').value.trim();
    const phone = document.getElementById('sdtnhan').value.trim();
    const address = document.getElementById('diachinhan').value.trim();
    const note = document.querySelector('.note-order').value.trim();
    
    if (!name || !phone || !address) {
        alert('Vui lòng điền đầy đủ thông tin giao hàng');
        return;
    }
    
    // Tạo đơn hàng
    const order = {
        id: Date.now(),
        userId: JSON.parse(localStorage.getItem('currentuser')).phone,
        items: checkoutData.items,
        total: checkoutData.total,
        receiverName: name,
        receiverPhone: phone,
        receiverAddress: address,
        note: note,
        status: 'pending',
        createdAt: new Date().toISOString(),
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked')?.value || 'cash'
    };
    
    // Lưu đơn hàng
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Xóa giỏ hàng
    CartService.clearCart();
    localStorage.removeItem('buyNowData');
    
    alert('Đặt hàng thành công!');
    window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.checkout-section')) {
        initCheckout();
        document.querySelector('.complete-checkout-btn').addEventListener('click', completeCheckout);
    }
});