/**
 * UI Service - Quản lý rendering giỏ hàng và header
 * ✓ Update cart count badge
 * ✓ Render cart list modal
 * ✓ Render checkout page
 * ✓ Một nơi duy nhất để update UI
 */

class UIService {
    /**
     * Format tiền VND
     * @param {number} price
     * @returns {string}
     */
    static formatVND(price) {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    }

    /**
     * Cập nhật số lượng giỏ hàng trên header
     */ 
    static updateCartBadge() {
        try {
            const totalQty = cartService.getTotalQuantity();
            const badges = document.querySelectorAll('.count-product-cart');
            
            if (badges.length === 0) {
                console.warn('⚠ UIService: .count-product-cart element không tìm thấy');
                return;
            }

            badges.forEach(badge => {
                badge.textContent = totalQty;
            });
            
            console.log(`✓ UIService: Update cart badge: ${totalQty}`);
        } catch (error) {
            console.error('❌ UIService updateCartBadge error:', error);
        }
    }

    /**
     * Render modal giỏ hàng (danh sách sản phẩm + tổng tiền)
     */
    static renderCartModal() {
        try {
            const cartListEl = document.querySelector('.cart-list');
            const emptyMsgEl = document.querySelector('.gio-hang-trong');
            const textPriceEl = document.querySelector('.text-price');

            if (!cartListEl) {
                console.warn('⚠ UIService: .cart-list element không tìm thấy');
                return;
            }

            const enrichedCart = cartService.enrichCart();
            const subtotal = cartService.getSubtotal();

            // Nếu giỏ trống
            if (enrichedCart.length === 0) {
                cartListEl.innerHTML = '';
                if (emptyMsgEl) emptyMsgEl.style.display = 'flex';
                if (textPriceEl) textPriceEl.textContent = '0đ';
                console.log('✓ UIService: Cart is empty');
                return;
            }

            if (emptyMsgEl) emptyMsgEl.style.display = 'none';

            // Render danh sách sản phẩm
            cartListEl.innerHTML = enrichedCart.map(item => this.createCartItemHTML(item)).join('');

            // Cập nhật tổng tiền
            if (textPriceEl) {
                textPriceEl.textContent = this.formatVND(subtotal);
            }

            console.log(`✓ UIService: Rendered cart with ${enrichedCart.length} items`);
        } catch (error) {
            console.error('❌ UIService renderCartModal error:', error);
        }
    }

    /**
     * HTML template cho 1 item trong giỏ
     * @param {Object} item - {id, title, price, img, quantity, finalPrice}
     * @returns {string} HTML
     */
    static createCartItemHTML(item) {
        return `
            <li class="cart-item" data-id="${item.id}">
                <div class="cart-item-info">
                    <p class="cart-item-title">${item.title || 'Sản phẩm'}</p>
                    <span class="cart-item-price">
                        ${this.formatVND(item.finalPrice)}
                    </span>
                </div>
                <div class="cart-item">
                    <div class="cart-item-img">
                        <img src="${item.img || 'assets/img/placeholder.png'}" 
                             alt="${item.title}"
                             onerror="this.src='assets/img/placeholder.png'">
                    </div>
                    <div class="cart-item-control">
                        <button class="cart-item-delete" 
                                onclick="cartService.removeFromCart(${item.id}); uiService.renderCartModal(); uiService.updateCartBadge();">
                            Xóa
                        </button>
                        <div class="buttons_added">
                            <input class="minus is-form" type="button" value="-"
                                   onclick="cartService.updateQuantity(${item.id}, ${Math.max(1, item.quantity - 1)}); uiService.renderCartModal(); uiService.updateCartBadge();">
                            <input class="input-qty" max="100" min="1" type="number" value="${item.quantity}"
                                   onchange="cartService.updateQuantity(${item.id}, this.value); uiService.renderCartModal(); uiService.updateCartBadge();">
                            <input class="plus is-form" type="button" value="+"
                                   onclick="cartService.updateQuantity(${item.id}, ${item.quantity + 1}); uiService.renderCartModal(); uiService.updateCartBadge();">
                        </div>
                    </div>
                </div>
            </li>
        `;
    }

    /**
     * Render trang checkout
     */
    static renderCheckoutPage() {
        try {
            const enrichedCart = cartService.enrichCart();
            const subtotal = cartService.getSubtotal();
            const isDelivery = document.getElementById('giaotannoi')?.classList.contains('active') !== false;
            const shipping = cartService.getShippingFee(isDelivery);
            const total = subtotal + shipping;

            // Cập nhật danh sách sản phẩm checkout
            const listOrderEl = document.getElementById('list-order-checkout');
            if (listOrderEl) {
                listOrderEl.innerHTML = enrichedCart.map(item => `
                    <div class="food-total">
                        <div class="count">${item.quantity}×</div>
                        <div class="info-food">
                            <div class="name-food">${item.title}</div>
                        </div>
                    </div>
                `).join('');
            }

            // Cập nhật tính toán tiền
            const subtotalEl = document.getElementById('checkout-cart-total');
            if (subtotalEl) {
                subtotalEl.textContent = this.formatVND(subtotal);
            }

            const shippingEl = document.getElementById('shippingPrice');
            if (shippingEl) {
                shippingEl.textContent = this.formatVND(shipping);
            }

            const totalEl = document.getElementById('checkout-cart-price-final');
            if (totalEl) {
                totalEl.textContent = this.formatVND(total);
            }

            // Cập nhật số lượng trong bill
            const countEl = document.querySelector('.total-bill-order .count');
            if (countEl) {
                countEl.textContent = cartService.getTotalQuantity();
            }

            console.log(`✓ UIService: Checkout page rendered - Subtotal: ${subtotal}, Total: ${total}`);
        } catch (error) {
            console.error('❌ UIService renderCheckoutPage error:', error);
        }
    }

    /**
     * Cập nhật TẤT CẢ UI liên quan giỏ hàng
     */
    static updateAllCartUI() {
        this.updateCartBadge();
        this.renderCartModal();
        this.renderCheckoutPage();
        console.log('✓ UIService: All UI updated');
    }

    /**
     * Show notification toast (nếu notifition.js đã load)
     * @param {string} message
     * @param {string} type - success, error, warning, info
     */
    static showNotification(message, type = 'success') {
        try {
            if (typeof toast === 'function') {
                toast({
                    title: type.charAt(0).toUpperCase() + type.slice(1),
                    message: message,
                    type: type,
                    duration: 3000
                });
            } else if (typeof showToast === 'function') {
                showToast(message, type);
            } else {
                console.log(`[${type.toUpperCase()}] ${message}`);
            }
        } catch (error) {
            console.error('❌ UIService showNotification error:', error);
        }
    }

    /**
     * Khởi tạo event listeners cho delivery method
     */
    static initDeliveryMethodListeners() {
        try {
            const giaotannoi = document.getElementById('giaotannoi');
            const tudenlay = document.getElementById('tudenlay');

            if (!giaotannoi || !tudenlay) {
                console.warn('⚠ UIService: Delivery method elements not found');
                return;
            }

            giaotannoi.addEventListener('click', () => {
                document.querySelectorAll('.type-order-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                giaotannoi.classList.add('active');
                this.renderCheckoutPage();
            });

            tudenlay.addEventListener('click', () => {
                document.querySelectorAll('.type-order-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                tudenlay.classList.add('active');
                this.renderCheckoutPage();
            });

            console.log('✓ UIService: Delivery method listeners initialized');
        } catch (error) {
            console.error('❌ UIService initDeliveryMethodListeners error:', error);
        }
    }
}

// Tạo global alias
const uiService = UIService;
