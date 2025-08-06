// Bundle Builder JavaScript
class BundleBuilder {
    constructor() {
        this.products = [
            {
                id: 1,
                title: 'Premium Coffee Beans',
                price: 24.99,
                image: "assets/1.jpg"
            },
            {
                id: 2,
                title: 'Artisan Tea Set',
                price: 19.99,
                image: "assets/2.jpg"
            },
            {
                id: 3,
                title: 'Stainless Steel Mug',
                price: 15.99,
                image: "assets/3.jpg"
            },
            {
                id: 4,
                title: 'French Press',
                price: 34.99,
                image: "assets/4.jpg"
            },
            {
                id: 5,
                title: 'Coffee Grinder',
                price: 29.99,
                image: "assets/5.jpg"
            },
            {
                id: 6,
                title: 'Tea Infuser',
                price: 12.99,
                image: "assets/6.jpg"
            }
        ];
        
        this.selectedProducts = [];
        this.minBundleItems = 3;
        this.discountPercentage = 30;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateUI();
    }

    bindEvents() {
        // Add to bundle buttons
        document.querySelectorAll('.add-to-bundle-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const button = e.target.closest('.add-to-bundle-btn');
                if (!button) return;
                const productId = parseInt(button.dataset.productId);
                this.toggleProduct(productId);
            });
        });

        // CTA button
        document.getElementById('cta-button').addEventListener('click', () => {
            this.addBundleToCart();
        });
    }

    toggleProduct(productId) {
        const productIndex = this.selectedProducts.findIndex(p => p.id === productId);
        const product = this.products.find(p => p.id === productId);
        
        if (productIndex > -1) {
            // Remove product
            this.selectedProducts.splice(productIndex, 1);
            this.updateButtonState(productId, false);
        } else {
            // Add product
            this.selectedProducts.push(product);
            this.updateButtonState(productId, true);
        }
        
        this.updateUI();
    }

    updateButtonState(productId, isSelected) {
        const button = document.querySelector(`[data-product-id="${productId}"]`);
        const card = button.closest('.product-card');
        
        if (isSelected) {
            button.classList.add('selected');
            button.querySelector('.btn-text').textContent = 'Added';
            card.classList.add('selected');
        } else {
            button.classList.remove('selected');
            button.querySelector('.btn-text').textContent = 'Add to Bundle';
            card.classList.remove('selected');
        }
    }

    updateUI() {
        this.updateProgressBar();
        this.updateSelectedItems();
        this.updateSummary();
        this.updateCTAButton();
    }

    updateProgressBar() {
        const progressFill = document.getElementById('progress-fill');
        const progressText = document.getElementById('progress-text');
        
        const progress = Math.min((this.selectedProducts.length / this.minBundleItems) * 100, 100);
        progressFill.style.width = `${progress}%`;
        
        progressText.textContent = `${this.selectedProducts.length}/${this.minBundleItems} items`;
    }

    updateSelectedItems() {
        const selectedItemsContainer = document.getElementById('selected-items');
        
        if (this.selectedProducts.length === 0) {
            selectedItemsContainer.innerHTML = '<p class="empty-state">Add products to build your bundle</p>';
            return;
        }

        selectedItemsContainer.innerHTML = this.selectedProducts.map(product => `
            <div class="selected-item" data-product-id="${product.id}">
                <img src="${product.image}" alt="${product.title}">
                <div class="selected-item-info">
                    <div class="selected-item-title">${product.title}</div>
                    <div class="selected-item-price">$${product.price.toFixed(2)}</div>
                </div>
                <button class="remove-item" onclick="bundleBuilder.removeProduct(${product.id})">×</button>
            </div>
        `).join('');
    }

    updateSummary() {
        const discountValue = document.getElementById('discount-value');
        const subtotalValue = document.getElementById('subtotal-value');
        
        const total = this.selectedProducts.reduce((sum, product) => sum + product.price, 0);
        const discountAmount = this.selectedProducts.length >= this.minBundleItems ? 
            (total * this.discountPercentage / 100) : 0;
        const finalTotal = total - discountAmount;
        
        discountValue.textContent = this.selectedProducts.length >= this.minBundleItems ? 
            `${this.discountPercentage}%` : '0%';
        subtotalValue.textContent = `$${finalTotal.toFixed(2)}`;
    }

    updateCTAButton() {
        const ctaButton = document.getElementById('cta-button');
        
        if (this.selectedProducts.length >= this.minBundleItems) {
            ctaButton.disabled = false;
            ctaButton.textContent = `Add Bundle to Cart (${this.selectedProducts.length} items)`;
        } else {
            ctaButton.disabled = true;
            ctaButton.textContent = `Add ${this.minBundleItems - this.selectedProducts.length} more items`;
        }
    }

    removeProduct(productId) {
        const productIndex = this.selectedProducts.findIndex(p => p.id === productId);
        if (productIndex > -1) {
            this.selectedProducts.splice(productIndex, 1);
            this.updateButtonState(productId, false);
            this.updateUI();
        }
    }

    addBundleToCart() {
        if (this.selectedProducts.length >= this.minBundleItems) {
            const bundleData = {
                products: this.selectedProducts,
                total: this.selectedProducts.reduce((sum, product) => sum + product.price, 0),
                discount: this.discountPercentage,
                finalTotal: this.selectedProducts.reduce((sum, product) => sum + product.price, 0) * (1 - this.discountPercentage / 100)
            };
            
            console.log('Bundle added to cart:', bundleData);
            alert(`Bundle added to cart!\n${this.selectedProducts.length} items with ${this.discountPercentage}% discount\nTotal: $${bundleData.finalTotal.toFixed(2)}`);
            
            // Optional: Reset bundle after adding to cart
            // this.resetBundle();
        }
    }

    resetBundle() {
        this.selectedProducts = [];
        document.querySelectorAll('.add-to-bundle-btn').forEach(btn => {
            btn.classList.remove('selected');
            btn.querySelector('.btn-text').textContent = 'Add to Bundle';
            btn.closest('.product-card').classList.remove('selected');
        });
        this.updateUI();
    }

    // Utility methods
    formatPrice(price) {
        return `$${price.toFixed(2)}`;
    }

    getTotalPrice() {
        return this.selectedProducts.reduce((sum, product) => sum + product.price, 0);
    }

    getDiscountedPrice() {
        const total = this.getTotalPrice();
        return this.selectedProducts.length >= this.minBundleItems ? 
            total * (1 - this.discountPercentage / 100) : total;
    }
}

// Initialize the bundle builder when DOM is loaded
let bundleBuilder;
document.addEventListener('DOMContentLoaded', () => {
    bundleBuilder = new BundleBuilder();
});

// Export for global access
window.bundleBuilder = bundleBuilder;
