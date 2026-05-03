/**
 * Product Service - Quản lý dữ liệu sản phẩm (Single Source of Truth)
 * ✓ Lấy từ initialization.js (global var products)
 * ✓ Cache để tránh lấy lại từ localStorage nhiều lần
 * ✓ Provide API đơn giản: getAll(), getById(id), search()
 */

class ProductService {
    constructor() {
        this.products = [];
        this.initialized = false;
    }

    /**
     * Khởi tạo - gọi NGAY SAU khi initialization.js load products vào global scope
     * @returns {Array} Danh sách sản phẩm
     */
    init() {
        try {
            // Lấy từ global var products (được khởi tạo bởi initialization.js)
            if (typeof products !== 'undefined' && Array.isArray(products)) {
                this.products = products;
                this.initialized = true;
                console.log(`✓ ProductService initialized với ${this.products.length} sản phẩm`);
                return this.products;
            }
            
            // Fallback: lấy từ localStorage nếu global không có
            const stored = localStorage.getItem('products');
            if (stored) {
                this.products = JSON.parse(stored);
                this.initialized = true;
                console.log(`✓ ProductService loaded từ localStorage: ${this.products.length} sản phẩm`);
                return this.products;
            }
            
            console.warn('⚠ ProductService: Không tìm thấy dữ liệu products');
            this.products = [];
            return [];
        } catch (error) {
            console.error('❌ ProductService init error:', error);
            this.products = [];
            return [];
        }
    }

    /**
     * Lấy tất cả sản phẩm
     * @returns {Array} Danh sách sản phẩm
     */
    getAll() {
        if (!this.initialized) this.init();
        return [...this.products];
    }

    /**
     * Lấy sản phẩm theo ID
     * @param {number} id - ID sản phẩm
     * @returns {Object|null} Sản phẩm hoặc null nếu không tìm thấy
     */
    getById(id) {
        if (!this.initialized) this.init();
        const product = this.products.find(p => p.id === parseInt(id));
        return product ? { ...product } : null;
    }

    /**
     * Lấy nhiều sản phẩm theo IDs
     * @param {Array} ids - Mảng ID
     * @returns {Array} Danh sách sản phẩm
     */
    getByIds(ids) {
        if (!this.initialized) this.init();
        return ids
            .map(id => this.getById(id))
            .filter(p => p !== null);
    }

    /**
     * Tìm kiếm sản phẩm
     * @param {string} keyword - Từ khóa
     * @param {string} category - Danh mục (optional)
     * @returns {Array} Kết quả tìm kiếm
     */
    search(keyword, category = null) {
        if (!this.initialized) this.init();
        
        let results = this.products;

        // Lọc theo danh mục nếu có
        if (category && category !== 'Tất cả') {
            results = results.filter(p => p.category === category);
        }

        // Tìm kiếm theo từ khóa
        if (keyword) {
            const lowerKeyword = keyword.toLowerCase();
            results = results.filter(p =>
                p.title.toLowerCase().includes(lowerKeyword) ||
                p.description.toLowerCase().includes(lowerKeyword) ||
                p.category.toLowerCase().includes(lowerKeyword)
            );
        }

        return results;
    }

    /**
     * Lấy sản phẩm theo danh mục
     * @param {string} category - Tên danh mục
     * @returns {Array} Danh sách sản phẩm
     */
    getByCategory(category) {
        if (!this.initialized) this.init();
        if (category === 'Tất cả') {
            return this.getAll();
        }
        return this.products.filter(p => p.category === category);
    }

    /**
     * Lấy danh sách tất cả các danh mục
     * @returns {Array} Danh sách danh mục
     */
    getCategories() {
        if (!this.initialized) this.init();
        const categories = new Set(this.products.map(p => p.category));
        return Array.from(categories).sort();
    }

    /**
     * Kiểm tra sản phẩm có tồn tại
     * @param {number} id - ID sản phẩm
     * @returns {boolean}
     */
    exists(id) {
        if (!this.initialized) this.init();
        return this.products.some(p => p.id === parseInt(id));
    }

    /**
     * Tính giá cuối cùng (sau giảm)
     * @param {number} price - Giá gốc
     * @param {number} discount - Phần trăm giảm
     * @returns {number} Giá sau giảm
     */
    static calculateFinalPrice(price, discount) {
        return Math.round(price * (1 - (discount || 0) / 100));
    }

    /**
     * Lấy sản phẩm có discount cao nhất
     * @param {number} limit - Số lượng (default: 10)
     * @returns {Array} Sản phẩm có discount cao
     */
    getTopDiscounted(limit = 10) {
        if (!this.initialized) this.init();
        return this.products
            .sort((a, b) => (b.discount || 0) - (a.discount || 0))
            .slice(0, limit);
    }

    /**
     * Lấy sản phẩm bán chạy
     * @param {number} limit - Số lượng (default: 10)
     * @returns {Array} Sản phẩm bán chạy
     */
    getTopSelling(limit = 10) {
        if (!this.initialized) this.init();
        return this.products
            .sort((a, b) => (b.sold || 0) - (a.sold || 0))
            .slice(0, limit);
    }

    /**
     * Lấy sản phẩm được đánh giá cao
     * @param {number} limit - Số lượng (default: 10)
     * @returns {Array} Sản phẩm được đánh giá cao
     */
    getTopRated(limit = 10) {
        if (!this.initialized) this.init();
        return this.products
            .sort((a, b) => (b.rating || 0) - (a.rating || 0))
            .slice(0, limit);
    }
}

// Tạo global instance (singleton pattern)
const productService = new ProductService();

// Auto-init khi DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        productService.init();
    });
} else {
    productService.init();
}
