/**
 * Cart Service - Quản lý giỏ hàng
 * ✓ Lưu chỉ: { productId: number, quantity: number }
 * ✓ Không lưu full product object
 * ✓ Mapping product info dùng cartService.enrichCart()
 * ✓ Single source of truth: localStorage['cart']
 */

const CartService = {
    getCart() {
        return JSON.parse(localStorage.getItem('cart')) || [];
    },
    
    addToCart(productId, quantity = 1) {
        let cart = this.getCart();
        const existingItem = cart.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ productId, quantity });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        return cart;
    },
    
    removeFromCart(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.productId !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        return cart;
    },
    
    updateQuantity(productId, quantity) {
        let cart = this.getCart();
        const item = cart.find(item => item.productId === productId);
        if (item && quantity > 0) {
            item.quantity = quantity;
        } else if (quantity <= 0) {
            cart = cart.filter(item => item.productId !== productId);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        return cart;
    },
    
    clearCart() {
        localStorage.removeItem('cart');
    },
    
    getCartTotal() {
        const cart = this.getCart();
        const products = JSON.parse(localStorage.getItem('products')) || [];
        
        let total = 0;
        cart.forEach(item => {
            const product = products.find(p => p.id === item.productId);
            if (product) {
                const discountedPrice = Math.round(product.price * (100 - product.discount) / 100);
                total += discountedPrice * item.quantity;
            }
        });
        
        return total;
    }
};
