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

// Member data
const members = [
    {
        id: 1,
        name: "John Smith",
        type: "VIP",
        memberSince: "January 2022",
        points: 2850,
        totalOrders: 127,
        totalSpent: 3240,
        avatar: "👨‍💼",
        email: "john.smith@email.com"
    },
    {
        id: 2,
        name: "Sarah Chen",
        type: "Premium",
        memberSince: "March 2023",
        points: 1650,
        totalOrders: 89,
        totalSpent: 2150,
        avatar: "👩‍💻",
        email: "sarah.chen@email.com"
    },
    {
        id: 3,
        name: "Mike Johnson",
        type: "Regular",
        memberSince: "June 2023",
        points: 750,
        totalOrders: 45,
        totalSpent: 980,
        avatar: "👨‍🔧",
        email: "mike.johnson@email.com"
    },
    {
        id: 4,
        name: "Emma Wilson",
        type: "VIP",
        memberSince: "September 2021",
        points: 4200,
        totalOrders: 203,
        totalSpent: 5680,
        avatar: "👩‍🎨",
        email: "emma.wilson@email.com"
    },
    {
        id: 5,
        name: "David Brown",
        type: "Premium",
        memberSince: "November 2022",
        points: 1920,
        totalOrders: 78,
        totalSpent: 2450,
        avatar: "👨‍🍳",
        email: "david.brown@email.com"
    },
    {
        id: 6,
        name: "Lisa Garcia",
        type: "Regular",
        memberSince: "February 2024",
        points: 420,
        totalOrders: 23,
        totalSpent: 560,
        avatar: "👩‍🌾",
        email: "lisa.garcia@email.com"
    },
    {
        id: 7,
        name: "Robert Lee",
        type: "VIP",
        memberSince: "April 2021",
        points: 3750,
        totalOrders: 156,
        totalSpent: 4890,
        avatar: "👨‍⚖️",
        email: "robert.lee@email.com"
    },
    {
        id: 8,
        name: "Maria Rodriguez",
        type: "Premium",
        memberSince: "August 2023",
        points: 1380,
        totalOrders: 67,
        totalSpent: 1850,
        avatar: "👩‍⚕️",
        email: "maria.rodriguez@email.com"
    },
    {
        id: 9,
        name: "James Taylor",
        type: "Regular",
        memberSince: "December 2023",
        points: 290,
        totalOrders: 18,
        totalSpent: 385,
        avatar: "👨‍🎓",
        email: "james.taylor@email.com"
    },
    {
        id: 10,
        name: "Jennifer Davis",
        type: "Premium",
        memberSince: "May 2022",
        points: 2150,
        totalOrders: 94,
        totalSpent: 2890,
        avatar: "👩‍🏫",
        email: "jennifer.davis@email.com"
    }
];

let filteredMembers = [...members];

// Create member card HTML
function createMemberCard(member) {
    const cardClass = member.type.toLowerCase();
    return `
        <div class="member-card ${cardClass}" data-member-id="${member.id}">
            <div class="member-info">
                <div class="member-avatar">${member.avatar}</div>
                <div class="member-details">
                    <h3 class="member-name">${member.name}</h3>
                    <p class="member-type">${member.type} Member</p>
                    <p class="member-since">Member since ${member.memberSince}</p>
                    <div class="member-points">
                        <span class="points-number">${member.points}</span>
                        <span class="points-icon">★</span>
                        <span style="margin-left: 5px;">points</span>
                    </div>
                </div>
            </div>
            <div class="member-stats">
                <div class="stat-item">
                    <span class="stat-number">${member.totalOrders}</span>
                    <span class="stat-label">Orders</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">RM ${member.totalSpent}</span>
                    <span class="stat-label">Spent</span>
                </div>
            </div>
            <div class="member-actions">
                <button class="action-btn details-btn" onclick="viewDetails(${member.id})">DETAILS</button>
                <button class="action-btn delete-btn">DELETE</button>
            </div>
        </div>
    `;
}

// Render members
function renderMembers(memberList = filteredMembers) {
    const memberGrid = document.getElementById('memberGrid');
    if (memberList.length === 0) {
        memberGrid.innerHTML = '<p style="text-align: center; color: #666; font-size: 1.2rem; grid-column: 1 / -1;">No members found.</p>';
    } else {
        memberGrid.innerHTML = memberList.map(member => createMemberCard(member)).join('');
    }
}

// Search functionality
function searchMembers(searchTerm) {
    filteredMembers = members.filter(member => 
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    renderMembers(filteredMembers);
}

// View member details
window.viewDetails = function(memberId) {
    // Redirect to member view page
    window.location.href = '/page/member_view.html';
}

// Add new member
function addNewMember() {
    const name = prompt('Enter member name:');
    if (!name) return;
    
    const email = prompt('Enter member email:');
    if (!email) return;
    
    const type = prompt('Enter member type (Regular/Premium/VIP):');
    if (!type) return;
    
    const avatars = ['👨‍💼', '👩‍💻', '👨‍🔧', '👩‍🎨', '👨‍🍳', '👩‍🌾', '👨‍⚖️', '👩‍⚕️', '👨‍🎓', '👩‍🏫'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    
    const currentDate = new Date();
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    const memberSince = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    
    const newMember = {
        id: Math.max(...members.map(mem => mem.id)) + 1,
        name: name,
        type: type,
        memberSince: memberSince,
        points: 0,
        totalOrders: 0,
        totalSpent: 0,
        avatar: randomAvatar,
        email: email
    };
    
    members.push(newMember);
    searchMembers(document.getElementById('searchInput').value);
    
    // Scroll to the new member card
    setTimeout(() => {
        const newCard = document.querySelector(`[data-member-id="${newMember.id}"]`);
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
    // Render initial members
    renderMembers();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        searchMembers(e.target.value);
    });
    
    // Add button functionality
    const addBtn = document.getElementById('addBtn');
    addBtn.addEventListener('click', addNewMember);
    
    // Add some entrance animations
    setTimeout(() => {
        const cards = document.querySelectorAll('.member-card');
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


