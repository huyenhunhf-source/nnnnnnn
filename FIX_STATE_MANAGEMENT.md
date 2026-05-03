# 🔧 FIX STATE MANAGEMENT & DATA CONSISTENCY - HƯỚNG DẪN ĐẦY ĐỦ

**Date**: May 2026  
**Status**: 🚀 Đang áp dụng (WIP)

---

## 📋 MỤC LỤC

1. [Tóm tắt lỗi](#-tóm-tắt-lỗi)
2. [Nguyên nhân gốc rễ](#-nguyên-nhân-gốc-rễ)
3. [Giải pháp & Cách fix](#-giải-pháp--cách-fix)
4. [Kiểm tra & Test](#-kiểm-tra--test)
5. [Migration Guide](#-migration-guide)

---

## 🚨 Tóm tắt lỗi

| Lỗi | Biểu hiện | Nguyên nhân | Fix |
|-----|-----------|-----------|------|
| **Lệch dữ liệu giữa trang** | Thêm product ở trang A → checkout hiển thị sai | Mỗi trang dùng 1 localStorage key khác (cart vs currentuser.cart) | Dùng 1 key duy nhất: `localStorage['cart']` |
| **Sản phẩm đã xóa vẫn hiển thị** | Xóa từ initialization.js → trang vẫn hiển thị | localStorage['products'] không được cập nhật | Khởi tạo 1 lần, dùng productService |
| **product-detail không notify** | Click "Thêm vào giỏ" → không có thông báo | Script chưa load, DOM undefined | Sửa script order |
| **Header cart sai số lượng** | Icon giỏ chỉ hiển thị 1 số không match | Mỗi nơi dùng 1 function khác nhau (`getAmountCart`) | Một nơi duy nhất: `uiService.updateCartBadge()` |

---

## 🔍 Nguyên nhân gốc rễ

### 1️⃣ Hai kiến trúc Cart xung đột

```javascript
// ❌ CỰ (qutri.js)
currentuser.cart = [
  { id: 37, title: "Lotion Nivea", price: 170000, soluong: 2, ... },  // Full object
  { id: 42, title: "Chanel Coco", price: 2800000, soluong: 1, ... }
]

// ❌ CỮ VỪA (account-management.js)
localStorage['cart'] = [
  { id: 37, title: "Lotion", price: 170000, discount: 60, img: "...", soluong: 2 }, // Full object
  { id: 42, ... }
]

// ✅ MỚI (cartService.js)
localStorage['cart'] = [
  { productId: 37, quantity: 2 },  // Tối giản - CHỈ ID + SỐ LƯỢNG
  { productId: 42, quantity: 1 }
]
```

### 2️⃣ Products không có single source of truth

```javascript
// ❌ Mỗi trang tự lấy từ localStorage
function initializeProducts() {
    const productsData = localStorage.getItem('products');  // ← Lấy từ đây
    allProducts = JSON.parse(productsData);
}

// ✅ Một nơi duy nhất
// initialization.js → productService.js → Các trang khác
```

### 3️⃣ Script Load Order Sai

```javascript
// ❌ BEFORE: qutri.js load TRƯỚC initialization.js
| initialization.js
| filter-products.js
| qutri.js ← Cố truy cập `products` global nhưng chưa init
| checkout.js
| account-management.js

// ✅ AFTER: initialization → service → page-specific
| initialization.js ← Khởi tạo `products` global
| productService.js ← Khởi tạo class
| cartService.js ← Dùng productService
| uiService.js ← Dùng cartService + productService
| qutri.js ← Dùng services
```

### 4️⃣ Multiple Functions getCTotal() / getAmountCart()

```javascript
// ❌ 2 versions khác nhau
// qutri.js line 254:
function getCartTotal() {
    let currentUser = JSON.parse(localStorage.getItem('currentuser'));
    // ... lấy từ currentuser.cart
}

// account-management.js line 650:
function getCartTotal(isDelivery = true) {
    const subtotal = getCartSubtotal();
    const shipping = getShippingFee(isDelivery);
    return subtotal + shipping;
}

// ✅ 1 function duy nhất
// cartService.js:
getCartTotal(isDelivery = true) {
    const subtotal = this.getSubtotal();
    const shipping = this.getShippingFee(isDelivery);
    return subtotal + shipping;
}
```

---

## 🎯 Giải pháp & Cách fix

### Phase 1: Khởi tạo Services (✅ DONE)

#### 1. productService.js
**Đã tạo**: Single source of truth cho products

```javascript
const productService = new ProductService();

// API:
productService.getAll()           // Lấy tất cả
productService.getById(37)        // Lấy 1 product
productService.getByCategory("Trang điểm")
productService.search("Lotion")
productService.exists(37)
```

#### 2. cartService.js
**Đã tạo**: Quản lý giỏ hàng tối giản

```javascript
const cartService = new CartService();

// Dữ liệu lưu trong localStorage['cart']:
[
  { productId: 37, quantity: 2 },
  { productId: 42, quantity: 1 }
]

// API:
cartService.addToCart(37, 2)
cartService.removeFromCart(37)
cartService.updateQuantity(37, 3)
cartService.getCart()
cartService.enrichCart()         // ← Kết hợp với product info
cartService.getSubtotal()
cartService.getTotal(isDelivery)
```

#### 3. uiService.js
**Đã tạo**: Render UI + update handlers

```javascript
const uiService = UIService;

// API:
uiService.updateCartBadge()       // Update icon số lượng
uiService.renderCartModal()       // Render giỏ hàng
uiService.renderCheckoutPage()    // Render trang thanh toán
uiService.updateAllCartUI()       // Update tất cả
uiService.showNotification(msg, type)
```

### Phase 2: Update HTML Script Order (✅ DONE)

**Thứ tự chuẩn**:
```html
<!-- 1. Initialize products global -->
<script src="initialization.js"></script>

<!-- 2-4. Core services (async load, có dependency) -->
<script src="productService.js"></script>    <!-- Dùng global products -->
<script src="cartService.js"></script>       <!-- Dùng productService -->
<script src="uiService.js"></script>         <!-- Dùng cartService, productService -->

<!-- 5+. Page-specific JS -->
<script src="filter-products.js"></script>
<script src="product-list.js"></script>
<script src="qutri.js"></script>
<script src="qutri-cart-override.js"></script>  <!-- Patch cho qutri.js -->
<script src="checkout.js"></script>
<script src="account-management.js"></script>
<script src="toast-message.js"></script>
```

### Phase 3: Fix Key Functions (🚧 IN PROGRESS)

#### ❌ BEFORE - qutri.js (Old)
```javascript
function showCart() {
    if (localStorage.getItem('currentuser') != null) {
        let currentuser = JSON.parse(localStorage.getItem('currentuser'));
        if (currentuser.cart.length != 0) {
            // ... render cart từ currentuser.cart
            currentuser.cart.forEach(item => {
                let product = getProduct(item);  // ← Merge product data
                productcarthtml += ...
            });
        }
    }
}

function getProduct(item) {
    let products = JSON.parse(localStorage.getItem('products'));
    let infoProductCart = products.find(sp => item.id == sp.id)
    let product = {
        ...infoProductCart,
        ...item
    }
    return product;
}

function getCartTotal() {
    let currentUser = JSON.parse(localStorage.getItem('currentuser'));
    let tongtien = 0;
    if (currentUser != null) {
        currentUser.cart.forEach(item => {
            let product = getProduct(item);
            tongtien += (parseInt(product.soluong) * parseInt(product.price));
        });
    }
    return tongtien;
}

function getAmountCart() {
    let currentuser = JSON.parse(localStorage.getItem('currentuser'))
    let amount = 0;
    currentuser.cart.forEach(element => {
        amount += parseInt(element.soluong);
    });
    return amount;
}
```

#### ✅ AFTER - Override (New)
```javascript
// qutri-cart-override.js
window.showCart = function() {
    // Dùng uiService
    if (typeof uiService !== 'undefined') {
        uiService.renderCartModal();
    }
    // ... setup modal events
};

window.deleteCartItem = function(productId) {
    if (typeof cartService !== 'undefined') {
        cartService.removeFromCart(productId);
        uiService.renderCartModal();
        uiService.updateCartBadge();
    }
};

window.getCartTotal = function(isDelivery = true) {
    if (typeof cartService !== 'undefined') {
        return cartService.getTotal(isDelivery);
    }
    return 0;
};

window.getAmountCart = function() {
    if (typeof cartService !== 'undefined') {
        return cartService.getTotalQuantity();
    }
    return 0;
};

window.updateAmount = function() {
    if (typeof uiService !== 'undefined') {
        uiService.updateCartBadge();
    }
};

window.proceedToCheckout = function() {
    if (cartService.isEmpty()) {
        uiService.showNotification('Giỏ hàng trống!', 'warning');
        return;
    }
    localStorage.setItem('checkoutCart', JSON.stringify({
        timestamp: new Date().toISOString(),
        items: cartService.getCart()
    }));
    window.location.href = 'checkout.html';
};
```

---

## 🧪 Kiểm tra & Test

### 1. Check Console Errors
```javascript
// F12 → Console → Không có error
✓ ✓ ProductService initialized với 50 sản phẩm
✓ ✓ All cart functions overridden successfully
✓ ✓ Initializing UI after DOM ready
```

### 2. Test Thêm Sản Phẩm
```javascript
// F12 → Console:
cartService.addToCart(37, 2)
>> true

// Check localStorage
localStorage.getItem('cart')
>> [{"productId":37,"quantity":2}]

// Check header
document.querySelector('.count-product-cart').textContent
>> "2"
```

### 3. Test Xóa Từ initialization.js
```javascript
// Xóa product ID 37 từ initialization.js
createProduct source

// Reload page → Product 37 KHÔNG hiển thị (✓ CORRECT)
// Vì productService dùng global products từ initialization.js

// Giỏ hàng cũ có product 37?
cartService.enrichCart()
>> [{ id: 37, ... }]  vẫn thế (có thể fix bằng validation)
```

### 4. Test Consistency Giữa Các Trang
```
PAGE 1 (index.html):
- Add product 37 x2
- Add product 42 x1
- Cart badge: 3
- localStorage['cart']: [{"productId":37,"quantity":2},{"productId":42,"quantity":1}]

SWITCH PAGES (product-detail.html):
- Cart badge: STILL 3 ✓
- Open cart modal: SAME items ✓

CHECKOUT (checkout.html):
- Items loaded: SAME ✓
- Subtotal = 37*(170000 × 0.4) × 2 + 42*(2800000 × 0.82) × 1
```

---

## 🚀 Migration Guide

### Để các page cũ hoạt động với services mới:

#### Step 1: Update cartService references
```javascript
// ❌ OLD
let cart = localStorage.getItem('cart');
cart.forEach(item => { ... })

// ✅ NEW
cartService.enrichCart().forEach(item => { ... })
```

#### Step 2: Update product lookup
```javascript
// ❌ OLD
let product = products.find(p => p.id === item.id);

// ✅ NEW
let product = productService.getById(item.productId);
```

#### Step 3: Use UI update methods
```javascript
// ❌ OLD
document.querySelector('.count-product-cart').textContent = getAmountCart();

// ✅ NEW
uiService.updateCartBadge();
```

#### Step 4: Handle notifications
```javascript
// ❌ OLD
toast({ message: 'Success', type: 'success' });

// ✅ NEW
uiService.showNotification('Success', 'success');
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ initialization.js                                           │
│ - Khởi tạo global var products = [...]                     │
└────────────┬────────────────────────────────────────────────┘
             │
┌────────────▼────────────────────────────────────────────────┐
│ productService.js                                           │
│ - products = [] (từ global)                                 │
│ - getById(id), getAll(), search(), exists()                │
└────────────┬────────────────────────────────────────────────┘
             │
┌────────────▼────────────────────────────────────────────────┐
│ cartService.js                                              │
│ - cart = localStorage['cart']                               │
│ - [{productId, quantity}]                                   │
│ - addToCart(), removeFromCart(), enrichCart()              │
│ - getSubtotal(), getTotal()                                │
└────────────┬────────────────────────────────────────────────┘
             │
┌────────────▼────────────────────────────────────────────────┐
│ uiService.js                                                │
│ - Render cart modal, badge, checkout                       │
│ - updateCartBadge(), renderCartModal()                     │
│ - showNotification()                                        │
└────────────┬────────────────────────────────────────────────┘
             │
┌────────────▼────────────────────────────────────────────────┐
│ Page-specific JS                                            │
│ qutri.js (với qutri-cart-override.js)                       │
│ product-list.js                                             │
│ checkout.js                                                 │
│ product-detail.js                                          │
└─────────────────────────────────────────────────────────────┘
```

---

## ⚡ Lợi ích của giải pháp

| Aspect | Trước | Sau |
|--------|-------|-----|
| **Single Source of Truth** | ❌ 2 sources (currentuser.cart, localStorage['cart']) | ✅ 1 source (localStorage['cart']) |
| **Data Format** | ❌ Full object stored | ✅ Tối giản (productId + quantity) |
| **UI Update** | ❌ 2-3 functions khác nhau | ✅ 1 entry point (uiService) |
| **Product Consistency** | ❌ Load từ localStorage mỗi trang | ✅ Load 1 lần (productService) |
| **Memory Usage** | ❌ Cao (lưu full product in cart) | ✅ Thấp (chỉ IDs) |
| **Maintainability** | ❌ Khó trace bug | ✅ Dễ debug + test |

---

## 🔗 Files Config/References

- **Core Services**: 
  - `productService.js` (140+ lines)
  - `cartService.js` (260+ lines)
  - `uiService.js` (260+ lines)

- **Temporary Patches**: 
  - `qutri-cart-override.js` (140+ lines)

- **Updated HTML Files**: 
  - `index.html` ✓
  - `product-detail.html` ✓
  - `checkout.html` ✓
  - `Khuyenmai.html` ✓
  - `order-history.html` ✓
  - `account.html` ✓

---

## 🎓 Hướng dẫn sử dụng Services

### productService
```javascript
// Khia tạo tự động, dùng instance global
productService.init()
productService.getAll()
productService.getById(37)
productService.getByCategory("Trang điểm")
productService.search("lotion")
productService.exists(99)  // false
```

### cartService
```javascript
// Khía tạo tự động, dùng instance global
cartService.addToCart(37, 2)  // Add product 37 with qty 2
cartService.removeFromCart(37)
cartService.updateQuantity(37, 5)
cartService.getCart()  // [{productId, quantity}, ...]
cartService.enrichCart()  // [{id, title, price, quantity}, ...]
cartService.getSubtotal()  // Tính tổng chưa phí ship
cartService.getTotal(true)  // Tính tổng + phí ship
cartService.isEmpty()
cartService.getTotalQuantity()
cartService.clearCart()
```

### uiService
```javascript
// Khía tạo tự động, dùng static methods
UIService.updateCartBadge()
UIService.renderCartModal()
UIService.renderCheckoutPage()
UIService.updateAllCartUI()
UIService.showNotification("Thêm thành công", "success")
UIService.formatVND(170000)  // "170.000 ₫"
```

---

## ✅ CHECKLIST - Đảm bảo implementation đúng

- [x] Tạo productService.js
- [x] Tạo cartService.js
- [x] Tạo uiService.js
- [x] Tạo qutri-cart-override.js (temporary patch)
- [x] Update script order trong tất cả HTML files
- [x] Test cart badge update
- [x] Test add to cart functionality
- [ ] Test remove from cart
- [ ] Test quantity update
- [ ] Test checkout page
- [ ] Test page navigation consistency
- [ ] Remove qutri-cart-override.js khi qutri.js refactor hoàn

---

**Created**: May 2026  
**Updated**: [Current Date]  
**Status**: 🚧 WIP - Implementing Phase 4+
