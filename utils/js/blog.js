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

// Blog data
let blogs = [
    {
        id: 1,
        title: "The Art of Tea Brewing: A Complete Guide",
        category: "Tea Knowledge",
        author: "Sarah Chen",
        date: "June 25, 2025",
        excerpt: "Discover the secrets of perfect tea brewing with our comprehensive guide. Learn about water temperature, steeping times, and the best techniques for different tea varieties.",
        content: "Tea brewing is both an art and a science. The perfect cup requires attention to detail, from selecting quality leaves to controlling water temperature...",
        views: 1250,
        likes: 89
    },
    {
        id: 2,
        title: "5 Refreshing Summer Tea Recipes",
        category: "Recipes",
        author: "Mike Johnson",
        date: "June 22, 2025",
        excerpt: "Beat the heat with these delicious iced tea recipes. From fruity blends to creamy milk teas, we've got something for every taste preference.",
        content: "Summer is the perfect time to experiment with refreshing tea recipes. Here are five of our favorite combinations...",
        views: 980,
        likes: 67
    },
    {
        id: 3,
        title: "Health Benefits of Green Tea",
        category: "Health & Wellness",
        author: "Dr. Emily Watson",
        date: "June 20, 2025",
        excerpt: "Explore the incredible health benefits of green tea, from antioxidants to metabolism boosting properties. Learn why this ancient beverage is perfect for modern wellness.",
        content: "Green tea has been celebrated for centuries for its numerous health benefits. Modern science has confirmed what traditional wisdom has long known...",
        views: 1456,
        likes: 112
    },
    {
        id: 4,
        title: "CupPaTea Opens New Branch in Petaling Jaya",
        category: "Company News",
        author: "Marketing Team",
        date: "June 18, 2025",
        excerpt: "We're excited to announce the opening of our newest location in Petaling Jaya. Join us for the grand opening celebration with special offers and exclusive tastings.",
        content: "We are thrilled to expand our CupPaTea family with a brand new location in the heart of Petaling Jaya...",
        views: 756,
        likes: 45
    },
    {
        id: 5,
        title: "Tea Tasting Workshop This Weekend",
        category: "Events",
        author: "Events Team",
        date: "June 15, 2025",
        excerpt: "Join us for an immersive tea tasting experience this Saturday. Learn to identify different tea varieties and develop your palate with our expert tea masters.",
        content: "This weekend, we're hosting a special tea tasting workshop for enthusiasts of all levels...",
        views: 543,
        likes: 34
    }
];

let filteredBlogs = [...blogs];

// Create category badge class name
function getCategoryClass(category) {
    return category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, '');
}

// Create blog card HTML
function createBlogCard(blog) {
    return `
        <div class="blog-card" data-blog-id="${blog.id}">
            <div class="category-badge ${getCategoryClass(blog.category)}">${blog.category}</div>
            <div class="blog-header">
                <h3 class="blog-title">${blog.title}</h3>
                <div class="blog-meta">
                    <span class="blog-author">${blog.author}</span>
                    <span class="blog-date">${blog.date}</span>
                </div>
            </div>
            <p class="blog-excerpt">${blog.excerpt}</p>
            <div class="blog-stats">
                <div class="stat-item">
                    <span class="stat-icon">👁️</span>
                    <span>${blog.views} views</span>
                </div>
                <div class="stat-item">
                    <span class="stat-icon">❤️</span>
                    <span>${blog.likes} likes</span>
                </div>
            </div>
            <div class="blog-actions">
                <button class="action-btn view-btn" onclick="viewBlog(${blog.id})">VIEW</button>
                <button class="action-btn edit-btn" onclick="editBlog(${blog.id})">EDIT</button>
                <button class="action-btn delete-btn" onclick="deleteBlog(${blog.id})">DELETE</button>
            </div>
        </div>
    `;
}

// Render blogs
function renderBlogs(blogList = filteredBlogs) {
    const blogGrid = document.getElementById('blogGrid');
    if (blogList.length === 0) {
        blogGrid.innerHTML = `
            <div class="no-blogs">
                <div class="no-blogs-icon">📝</div>
                <p>No blogs found matching your criteria.</p>
            </div>
        `;
    } else {
        blogGrid.innerHTML = blogList.map(blog => createBlogCard(blog)).join('');
    }
}

// Filter blogs based on search term and category
function filterBlogs() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const selectedCategory = document.getElementById('categoryFilter').value;
    
    filteredBlogs = blogs.filter(blog => {
        const matchesSearch = blog.title.toLowerCase().includes(searchTerm) ||
                            blog.author.toLowerCase().includes(searchTerm) ||
                            blog.category.toLowerCase().includes(searchTerm) ||
                            blog.excerpt.toLowerCase().includes(searchTerm);
        
        const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    renderBlogs(filteredBlogs);
}

// View blog function
window.viewBlog = function(blogId) {
    const blog = blogs.find(b => b.id === blogId);
    if (blog) {
        // Increment view count
        blog.views++;
        alert(`Viewing Blog:\n\nTitle: ${blog.title}\nAuthor: ${blog.author}\nCategory: ${blog.category}\nViews: ${blog.views}\n\nContent Preview:\n${blog.content.substring(0, 200)}...\n\nThis would typically open the full blog post.`);
        renderBlogs(filteredBlogs);
    }
}

// Edit blog function
window.editBlog = function(blogId) {
    const blog = blogs.find(b => b.id === blogId);
    if (blog) {
        alert(`Edit Blog:\n\nID: ${blog.id}\nTitle: ${blog.title}\nAuthor: ${blog.author}\nCategory: ${blog.category}\n\nEdit functionality would open a form with current blog data.`);
    }
}

// Delete blog function
window.deleteBlog = function(blogId) {
    if (confirm('Are you sure you want to delete this blog post?')) {
        const index = blogs.findIndex(b => b.id === blogId);
        if (index !== -1) {
            const deletedBlog = blogs[index];
            blogs.splice(index, 1);
            
            // Add animation for deletion
            const card = document.querySelector(`[data-blog-id="${blogId}"]`);
            if (card) {
                card.style.transform = 'scale(0)';
                card.style.opacity = '0';
                setTimeout(() => {
                    filterBlogs();
                }, 300);
            }
            
            // Show success message
            setTimeout(() => {
                alert(`Blog "${deletedBlog.title}" has been deleted successfully.`);
            }, 400);
        }
    }
}

// Modal functionality
function showModal() {
    document.getElementById('blogModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideModal() {
    document.getElementById('blogModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('blogForm').reset();
}

// Add new blog
function addBlog(blogData) {
    const newBlog = {
        id: Math.max(...blogs.map(b => b.id)) + 1,
        title: blogData.title,
        category: blogData.category,
        author: blogData.author,
        date: new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }),
        excerpt: blogData.excerpt,
        content: blogData.content,
        views: 0,
        likes: 0
    };
    
    blogs.unshift(newBlog); // Add to beginning of array
    filterBlogs();
    hideModal();
    
    // Show success message and scroll to new blog
    setTimeout(() => {
        alert(`Blog "${newBlog.title}" has been added successfully!`);
        const newCard = document.querySelector(`[data-blog-id="${newBlog.id}"]`);
        if (newCard) {
            newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            newCard.style.transform = 'scale(1.05)';
            setTimeout(() => {
                newCard.style.transform = 'scale(1)';
            }, 300);
        }
    }, 100);
}

// Add entrance animations
function addLoadingAnimation() {
    const cards = document.querySelectorAll('.blog-card');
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
    // Render initial blogs
    renderBlogs();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', filterBlogs);
    
    // Category filter functionality
    const categoryFilter = document.getElementById('categoryFilter');
    categoryFilter.addEventListener('change', filterBlogs);
    
    // Add button functionality
    const addBtn = document.getElementById('addBtn');
    addBtn.addEventListener('click', showModal);
    
    // Modal functionality
    const modal = document.getElementById('blogModal');
    const closeBtn = modal.querySelector('.close');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const blogForm = document.getElementById('blogForm');
    
    closeBtn.addEventListener('click', hideModal);
    cancelBtn.addEventListener('click', hideModal);
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            hideModal();
        }
    });
    
    // Form submission
    blogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const blogData = {
            title: document.getElementById('blogTitle').value,
            category: document.getElementById('blogCategory').value,
            author: document.getElementById('blogAuthor').value,
            excerpt: document.getElementById('blogExcerpt').value,
            content: document.getElementById('blogContent').value
        };
        
        addBlog(blogData);
    });
    
    // Add entrance animations
    setTimeout(() => {
        addLoadingAnimation();
    }, 100);
    
    // Show blog count
    console.log(`Loaded ${blogs.length} blogs`);
});


