/**
 * qutri-cart-override.js
 * ⚠️ TEMPORARY: Override các functions cũ từ qutri.js để dùng cartService + uiService
 *
 * File này load AFTER qutri.js và override/patch các methods cũ.
 */

console.log('✓ qutri-cart-override.js loaded');

function overrideCartGlobals() {
    if (typeof cartService === 'undefined' || typeof uiService === 'undefined') {
        console.warn('⚠ Cart or UI services not available yet');
        return;
    }

    window.addCart = function(productId) {
        const quantity = parseInt(document.querySelector('.input-qty')?.value || 1);
        const added = cartService.addToCart(productId, quantity);
        if (!added) {
            uiService.showNotification('Không thể thêm sản phẩm vào giỏ hàng.', 'error');
            return;
        }
        uiService.updateAllCartUI();
        uiService.showNotification('✓ Đã thêm vào giỏ hàng!', 'success');
        if (typeof closeModal === 'function') closeModal();
    };

    window.showCart = function() {
        uiService.renderCartModal();

        const modalCart = document.querySelector('.modal-cart');
        const containerCart = document.querySelector('.cart-container');
        const themmon = document.querySelector('.them-mon');

        if (modalCart) modalCart.onclick = () => window.closeCart();
        if (themmon) themmon.onclick = () => window.closeCart();
        if (containerCart) {
            containerCart.addEventListener('click', (e) => e.stopPropagation());
        }

        uiService.updateCartBadge();
    };

    window.deleteCartItem = function(productId) {
        cartService.removeFromCart(productId);
        uiService.updateAllCartUI();
    };

    window.updateCartTotal = function() {
        const subtotal = cartService.getSubtotal();
        const textPriceEl = document.querySelector('.text-price');
        if (textPriceEl) {
            textPriceEl.textContent = window.vnd ? window.vnd(subtotal) : UIService.formatVND(subtotal);
        }
    };

    window.getCartTotal = function(isDelivery = true) {
        return cartService.getTotal(isDelivery);
    };

    window.getAmountCart = function() {
        return cartService.getTotalQuantity();
    };

    window.updateAmount = function() {
        uiService.updateCartBadge();
    };

    window.proceedToCheckout = function() {
        if (cartService.isEmpty()) {
            uiService.showNotification('Giỏ hàng trống!', 'warning');
            return;
        }

        localStorage.setItem('checkoutCart', JSON.stringify(cartService.getCart()));
        window.location.href = 'checkout.html';
    };

    uiService.updateAllCartUI();
    console.log('✓ Cart globals overridden successfully');
}

window.addEventListener('DOMContentLoaded', overrideCartGlobals);
window.addEventListener('load', overrideCartGlobals);

