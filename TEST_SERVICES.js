/**
 * TEST_SERVICES.js
 * Chạy các test để kiểm tra services hoạt động đúng
 * 
 * Cách sử dụng:
 * 1. Thêm script này vào cuối HTML file (trước </body>)
 * 2. Mở console (F12)
 * 3. Chạy: runAllTests()
 */

// ============ TEST HELPERS ============

const TEST_RESULTS = [];

function logTest(name, passed, details = '') {
    const status = passed ? '✅' : '❌';
    const msg = `${status} ${name}${details ? ' - ' + details : ''}`;
    console.log(msg);
    TEST_RESULTS.push({ name, passed, details });
}

function assert(condition, testName, message = '') {
    if (condition) {
        logTest(testName, true, message);
    } else {
        logTest(testName, false, message);
    }
    return condition;
}

// ============ SERVICE INITIALIZATION TESTS ============

function testProductServiceInit() {
    console.log('\n🧪 Testing ProductService Initialization...');
    
    assert(typeof ProductService !== 'undefined', 'ProductService class defined');
    assert(typeof productService !== 'undefined', 'productService instance exists');
    
    if (productService) {
        const allProducts = productService.getAll();
        assert(Array.isArray(allProducts), 'getAll() returns array');
        assert(allProducts.length > 0, `Products loaded (${allProducts.length} products)`);
        
        const prod37 = productService.getById(37);
        assert(prod37 !== null, 'Product #37 found');
        if (prod37) {
            assert(prod37.title === 'Lotion Nivea', 'Product 37 title correct', prod37.title);
        }
        
        const categories = productService.getCategories();
        assert(Array.isArray(categories), 'Categories loaded', `${categories.length} categories`);
    }
}

function testCartServiceInit() {
    console.log('\n🧪 Testing CartService Initialization...');
    
    assert(typeof CartService !== 'undefined', 'CartService class defined');
    assert(typeof cartService !== 'undefined', 'cartService instance exists');
    
    if (cartService) {
        const cart = cartService.getCart();
        assert(Array.isArray(cart), 'getCart() returns array');
        console.log(`  Current cart items: ${cart.length}`);
    }
}

function testUIServiceInit() {
    console.log('\n🧪 Testing UIService Initialization...');
    
    assert(typeof UIService !== 'undefined', 'UIService class defined');
    assert(typeof uiService !== 'undefined', 'uiService instance exists');
    
    if (uiService) {
        assert(typeof UIService.formatVND === 'function', 'formatVND method exists');
        assert(typeof UIService.updateCartBadge === 'function', 'updateCartBadge method exists');
        assert(typeof UIService.renderCartModal === 'function', 'renderCartModal method exists');
    }
}

// ============ CART OPERATIONS TESTS ============

function testCartOperations() {
    console.log('\n🧪 Testing Cart Operations...');
    
    if (!cartService) {
        logTest('Cart operations', false, 'cartService not available');
        return;
    }
    
    // Clear cart first
    cartService.clearCart();
    assert(cartService.isEmpty(), 'Cart is empty after clear');
    
    // Test add
    const addResult = cartService.addToCart(37, 2);
    assert(addResult === true, 'addToCart returns true');
    assert(!cartService.isEmpty(), 'Cart not empty after add', `${cartService.getTotalQuantity()} items`);
    
    const qty1 = cartService.getQuantity(37);
    assert(qty1 === 2, 'Quantity is 2', `Got ${qty1}`);
    
    // Test add more (should accumulate)
    cartService.addToCart(37, 1);
    const qty2 = cartService.getQuantity(37);
    assert(qty2 === 3, 'Quantity accumulates (2+1=3)', `Got ${qty2}`);
    
    // Test add different product
    cartService.addToCart(42, 1);
    assert(cartService.getTotalQuantity() === 4, 'Total quantity is 4', `Got ${cartService.getTotalQuantity()}`);
    
    // Test update quantity
    cartService.updateQuantity(37, 5);
    assert(cartService.getQuantity(37) === 5, 'Update quantity to 5', `Got ${cartService.getQuantity(37)}`);
    
    // Test remove
    cartService.removeFromCart(42);
    assert(cartService.getQuantity(42) === 0, 'Product 42 removed', `Got ${cartService.getQuantity(42)}`);
    
    // Test enrichCart
    const enriched = cartService.enrichCart();
    assert(Array.isArray(enriched), 'enrichCart returns array');
    assert(enriched.length > 0, `Enriched cart has ${enriched.length} items`);
    if (enriched[0]) {
        assert(enriched[0].title !== undefined, 'Enriched item has title', enriched[0].title);
    }
    
    // Clean up
    cartService.clearCart();
}

// ============ CALCULATION TESTS ============

function testCalculations() {
    console.log('\n🧪 Testing Calculations...');
    
    if (!cartService || !productService) {
        logTest('Calculations', false, 'Services not available');
        return;
    }
    
    cartService.clearCart();
    
    // Add product 37 (price: 170000, discount: 60%)
    cartService.addToCart(37, 2);
    
    const product37 = productService.getById(37);
    const finalPrice = ProductService.calculateFinalPrice(170000, 60);
    assert(finalPrice === 68000, 'Final price calculation (170000 × 40%)', `Got ${finalPrice}`);
    
    const subtotal = cartService.getSubtotal();
    const expected = 68000 * 2;
    assert(subtotal === expected, 'Subtotal correct (68000 × 2)', `Got ${subtotal}`);
    
    const total = cartService.getTotal(true);
    const expectedTotal = subtotal + 30000;  // +shipping fee
    assert(total === expectedTotal, 'Total with shipping', `Got ${total}`);
    
    // Test formatting
    const formatted = UIService.formatVND(170000);
    assert(formatted.includes('170'), 'VND format includes amount', formatted);
    
    cartService.clearCart();
}

// ============ DOM ELEMENT TESTS ============

function testDOMElements() {
    console.log('\n🧪 Testing DOM Elements...');
    
    const cartBadge = document.querySelector('.count-product-cart');
    assert(cartBadge !== null, 'Cart badge element exists');
    
    const cartModal = document.querySelector('.modal-cart');
    assert(cartModal !== null, 'Cart modal exists');
    
    const cartList = document.querySelector('.cart-list');
    assert(cartList !== null, 'Cart list exists');
    
    const checkoutBtn = document.querySelector('button.thanh-toan');
    assert(checkoutBtn !== null, 'Checkout button exists');
    
    const toast = document.querySelector('#toast');
    assert(toast !== null, 'Toast container exists');
}

// ============ INTEGRATION TESTS ============

function testIntegration() {
    console.log('\n🧪 Testing Integration...');
    
    if (!cartService || !uiService || !productService) {
        logTest('Integration', false, 'Services not available');
        return;
    }
    
    // Simulate user workflow
    cartService.clearCart();
    
    // 1. Add product
    cartService.addToCart(37, 2);
    
    // 2. Update badge
    const cartBadge = document.querySelector('.count-product-cart');
    if (cartBadge) {
        const initialBadge = cartBadge.textContent;
        uiService.updateCartBadge();
        const updatedBadge = cartBadge.textContent;
        assert(updatedBadge === '2', 'Cart badge updated after add', `Badge: ${updatedBadge}`);
    }
    
    // 3. Render cart
    uiService.renderCartModal();
    const cartItems = document.querySelectorAll('.cart-item');
    assert(cartItems.length > 0, `Cart modal rendered with items (${cartItems.length} items)`);
    
    // 4. Remove product
    cartService.removeFromCart(37);
    uiService.updateAllCartUI();
    assert(cartService.isEmpty(), 'Cart emptied after remove');
    
    const emptyMsg = document.querySelector('.gio-hang-trong');
    if (emptyMsg) {
        assert(getComputedStyle(emptyMsg).display !== 'none', 'Empty cart message shown');
    }
}

// ============ LEGACY COMPATIBILITY TESTS ============

function testLegacyCompat() {
    console.log('\n🧪 Testing Legacy Compatibility (qutri-cart-override.js)...');
    
    // These should exist due to override
    assert(typeof getCartTotal === 'function', 'getCartTotal() function exists');
    assert(typeof getAmountCart === 'function', 'getAmountCart() function exists');
    assert(typeof updateAmount === 'function', 'updateAmount() function exists');
    assert(typeof deleteCartItem === 'function', 'deleteCartItem() function exists');
    
    // Test they work
    cartService.clearCart();
    cartService.addToCart(37, 2);
    
    const amount = getAmountCart();
    assert(amount === 2, 'getAmountCart() returns correct value', `Got ${amount}`);
    
    const total = getCartTotal();
    assert(total > 0, 'getCartTotal() returns correct value', `Got ${total}`);
}

// ============ RUN ALL TESTS ============

function runAllTests() {
    console.clear();
    console.log('══════════════════════════════════════════════');
    console.log('🚀 RUNNING COMPREHENSIVE SERVICE TESTS');
    console.log('══════════════════════════════════════════════');
    
    const startTime = performance.now();
    
    try {
        testProductServiceInit();
        testCartServiceInit();
        testUIServiceInit();
        testDOMElements();
        testCartOperations();
        testCalculations();
        testLegacyCompat();
        testIntegration();
    } catch (error) {
        console.error('❌ Test execution error:', error);
        logTest('Overall', false, error.message);
    }
    
    const endTime = performance.now();
    const duration = (endTime - startTime).toFixed(2);
    
    // Summary
    console.log('\n══════════════════════════════════════════════');
    const passed = TEST_RESULTS.filter(t => t.passed).length;
    const total = TEST_RESULTS.length;
    const percentage = ((passed / total) * 100).toFixed(0);
    console.log(`📊 RESULTS: ${passed}/${total} tests passed (${percentage}%)`);
    console.log(`⏱️  Duration: ${duration}ms`);
    console.log('══════════════════════════════════════════════\n');
    
    if (passed === total) {
        console.log('✅ ALL TESTS PASSED! Services are working correctly.');
    } else {
        console.log('⚠️  Some tests failed. Check details above.');
    }
    
    return TEST_RESULTS;
}

// ============ EXPORT FOR CONSOLE ============

window.runAllTests = runAllTests;
window.TEST_RESULTS = TEST_RESULTS;

console.log('✓ Test utilities loaded. Run: runAllTests()');
