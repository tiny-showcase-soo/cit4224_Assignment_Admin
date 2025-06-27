import Lenis from 'lenis'

// smooth scroll
const lenis = new Lenis({
    duration: 2
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Product data
const products = [
    { id: 0, image: '/utils/image/cup.png', title: 'Buy 1 Free 1 Earl Grey', price: 8, category: 'Special Offers' },
    { id: 1, image: '/utils/image/cup.png', title: '50% Off Jasmine Tea', price: 7, category: 'Special Offers' },
    { id: 2, image: '/utils/image/cup.png', title: 'Classic Milk Tea', price: 6, category: 'Drinks' },
    { id: 3, image: '/utils/image/cup.png', title: 'Matcha Latte', price: 7, category: 'Drinks' },
    { id: 4, image: '/utils/image/cup.png', title: 'Chocolate Cake Slice', price: 5, category: 'Cakes' },
    { id: 5, image: '/utils/image/cup.png', title: 'Cheesecake', price: 6, category: 'Cakes' },
    { id: 6, image: '/utils/image/cup.png', title: 'Afternoon Tea Set', price: 15, category: 'Sets' },
    { id: 7, image: '/utils/image/cup.png', title: 'Family Tea Set', price: 25, category: 'Sets' },
    { id: 8, image: '/utils/image/cup.png', title: 'Fruit Tea Set', price: 18, category: 'Sets' }
];

let filteredProducts = [...products];

// Create category badge class name
function getCategoryClass(category) {
    return category.toLowerCase().replace(/\s+/g, '-');
}

// Create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="category-badge ${getCategoryClass(product.category)}">${product.category}</div>
            <div class="product-image placeholder">
                🍵
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">${product.price}</p>
                <p class="product-id">${product.id.toString().padStart(3, '0')}</p>
            </div>
            <div class="product-actions">
                <button class="action-btn edit-btn" onclick="editProduct(${product.id})">EDIT</button>
                <button class="action-btn delete-btn" onclick="deleteProduct(${product.id})">DELETE</button>
            </div>
        </div>
    `;
}

// Render products
function renderProducts(productList = filteredProducts) {
    const productGrid = document.getElementById('productGrid');
    if (productList.length === 0) {
        productGrid.innerHTML = `
            <div class="no-products">
                <div class="no-products-icon">🔍</div>
                <p>No products found matching your criteria.</p>
            </div>
        `;
    } else {
        productGrid.innerHTML = productList.map(product => createProductCard(product)).join('');
    }
}

// Filter products based on search term and category
function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const selectedCategory = document.getElementById('categoryFilter').value;
    
    filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm) ||
                            product.category.toLowerCase().includes(searchTerm) ||
                            product.id.toString().includes(searchTerm);
        
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    renderProducts(filteredProducts);
}

// Edit product function
window.editProduct = function(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`Edit Product:\n\nID: ${product.id}\nTitle: ${product.title}\nPrice: RM ${product.price}\nCategory: ${product.category}\n\nEdit functionality would be implemented here.`);
    }
}

// Delete product function
window.deleteProduct = function(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        const index = products.findIndex(p => p.id === productId);
        if (index !== -1) {
            const deletedProduct = products[index];
            products.splice(index, 1);
            
            // Add animation for deletion
            const card = document.querySelector(`[data-product-id="${productId}"]`);
            if (card) {
                card.style.transform = 'scale(0)';
                card.style.opacity = '0';
                setTimeout(() => {
                    filterProducts();
                }, 300);
            }
            
            // Show success message
            setTimeout(() => {
                alert(`Product "${deletedProduct.title}" has been deleted successfully.`);
            }, 400);
        }
    }
}

// Add product function (no functionality as requested)
function addProduct() {
    // No functionality as requested
    alert('Add product functionality is not implemented yet.');
}

// Add entrance animations
function addLoadingAnimation() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Render initial products
    renderProducts();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', filterProducts);
    
    // Category filter functionality
    const categoryFilter = document.getElementById('categoryFilter');
    categoryFilter.addEventListener('change', filterProducts);
    
    // Add button functionality (no functionality as requested)
    const addBtn = document.getElementById('addBtn');
    addBtn.addEventListener('click', addProduct);
    
    // Add entrance animations
    setTimeout(() => {
        addLoadingAnimation();
    }, 100);
    
    // Show product count
    console.log(`Loaded ${products.length} products`);
});



