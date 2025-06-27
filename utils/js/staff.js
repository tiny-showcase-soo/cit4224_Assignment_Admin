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

// Employee data
const employees = [
    {
        id: 1,
        name: "Cook",
        salary: "RM 2100 / month",
        rating: 4.9,
        avatar: "👨‍🍳",
        position: "Head Chef"
    },
    {
        id: 2,
        name: "Sarah Johnson",
        salary: "RM 2800 / month",
        rating: 4.7,
        avatar: "👩‍💼",
        position: "Manager"
    },
    {
        id: 3,
        name: "Mike Chen",
        salary: "RM 2200 / month",
        rating: 4.8,
        avatar: "👨‍🔧",
        position: "Maintenance"
    },
    {
        id: 4,
        name: "Emily Davis",
        salary: "RM 2000 / month",
        rating: 4.6,
        avatar: "👩‍💻",
        position: "Cashier"
    },
    {
        id: 5,
        name: "James Wilson",
        salary: "RM 2300 / month",
        rating: 4.5,
        avatar: "👨‍🍳",
        position: "Sous Chef"
    },
    {
        id: 6,
        name: "Lisa Anderson",
        salary: "RM 1900 / month",
        rating: 4.4,
        avatar: "👩‍🍳",
        position: "Baker"
    },
    {
        id: 7,
        name: "David Brown",
        salary: "RM 2400 / month",
        rating: 4.7,
        avatar: "👨‍💼",
        position: "Supervisor"
    },
    {
        id: 8,
        name: "Jennifer Lee",
        salary: "RM 2050 / month",
        rating: 4.3,
        avatar: "👩‍🍽️",
        position: "Server"
    },
    {
        id: 9,
        name: "Robert Garcia",
        salary: "RM 2150 / month",
        rating: 4.6,
        avatar: "👨‍🍽️",
        position: "Barista"
    },
    {
        id: 10,
        name: "Maria Rodriguez",
        salary: "RM 1950 / month",
        rating: 4.5,
        avatar: "👩‍🍽️",
        position: "Server"
    }
];

let filteredEmployees = [...employees];

// Create employee card HTML
function createEmployeeCard(employee) {
    return `
        <div class="employee-card" data-employee-id="${employee.id}">
            <div class="employee-info">
                <div class="employee-avatar">${employee.avatar}</div>
                <div class="employee-details">
                    <h3 class="employee-name">${employee.name}</h3>
                    <p class="employee-salary">${employee.salary}</p>
                    <div class="employee-rating">
                        <span class="rating-number">${employee.rating}</span>
                        <span class="star">★</span>
                    </div>
                </div>
            </div>
            <div class="employee-actions">
                <button class="action-btn details-btn" onclick="viewDetails(${employee.id})">DETAILS</button>
                <button class="action-btn delete-btn">DELETE</button>
            </div>
        </div>
    `;
}

// Render employees
function renderEmployees(employeeList = filteredEmployees) {
    const staffGrid = document.getElementById('staffGrid');
    if (employeeList.length === 0) {
        staffGrid.innerHTML = '<p style="text-align: center; color: #666; font-size: 1.2rem; grid-column: 1 / -1;">No employees found.</p>';
    } else {
        staffGrid.innerHTML = employeeList.map(employee => createEmployeeCard(employee)).join('');
    }
}

// Search functionality
function searchEmployees(searchTerm) {
    filteredEmployees = employees.filter(employee => 
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.position.toLowerCase().includes(searchTerm.toLowerCase())
    );
    renderEmployees(filteredEmployees);
}

// View employee details
window.viewDetails = function(employeeId) {
    // Redirect to staff view page
    window.location.href = '/page/staff_view.html';
}

// Add new employee
function addNewEmployee() {
    const name = prompt('Enter employee name:');
    if (!name) return;
    
    const position = prompt('Enter employee position:');
    if (!position) return;
    
    const salary = prompt('Enter monthly salary (e.g., 2100):');
    if (!salary) return;
    
    const avatars = ['👨‍🍳', '👩‍🍳', '👨‍💼', '👩‍💼', '👨‍🔧', '👩‍🔧', '👨‍💻', '👩‍💻', '👨‍🍽️', '👩‍🍽️'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    
    const newEmployee = {
        id: Math.max(...employees.map(emp => emp.id)) + 1,
        name: name,
        salary: `RM ${salary} / month`,
        rating: (Math.random() * 1 + 4).toFixed(1), // Random rating between 4.0 and 5.0
        avatar: randomAvatar,
        position: position
    };
    
    employees.push(newEmployee);
    searchEmployees(document.getElementById('searchInput').value);
    
    // Scroll to the new employee card
    setTimeout(() => {
        const newCard = document.querySelector(`[data-employee-id="${newEmployee.id}"]`);
        if (newCard) {
            newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            newCard.style.transform = 'scale(1.05)';
            setTimeout(() => {
                newCard.style.transform = 'scale(1)';
            }, 300);
        }
    }, 100);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Render initial employees
    renderEmployees();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        searchEmployees(e.target.value);
    });
    
    // Add button functionality
    const addBtn = document.getElementById('addBtn');
    addBtn.addEventListener('click', addNewEmployee);
    
    // Add some entrance animations
    setTimeout(() => {
        const cards = document.querySelectorAll('.employee-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 100);
});



