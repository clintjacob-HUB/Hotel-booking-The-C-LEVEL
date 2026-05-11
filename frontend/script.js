// API Base URL (changed from 3000 to 5000)
const API_URL = 'http://localhost:5000/api';

// ========== LOGIN FUNCTION ==========
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple demo login (since no auth endpoint yet)
    if (email === 'admin@hotel.com' && password === 'admin123') {
        localStorage.setItem('user', JSON.stringify({ role: 'admin', name: 'Admin User' }));
        window.location.href = 'dashboard.html';
    } else if (email === 'user@email.com' && password === '12345') {
        localStorage.setItem('user', JSON.stringify({ role: 'customer', name: 'Juan Dela Cruz' }));
        window.location.href = 'customer-rooms.html';
    } else {
        alert('Invalid credentials. Try: admin@hotel.com / admin123 OR user@email.com / 12345');
    }
});

// ========== DASHBOARD FUNCTIONS ==========
async function loadDashboard() {
    try {
        // Fetch rooms
        const roomsRes = await fetch(`${API_URL}/rooms`);
        const rooms = await roomsRes.json();
        
        // Fetch bookings
        const bookingsRes = await fetch(`${API_URL}/bookings`);
        const bookings = await bookingsRes.json();
        
        // Fetch users
        const usersRes = await fetch(`${API_URL}/users`);
        const users = await usersRes.json();
        
        // Calculate stats
        const totalRooms = rooms.length;
        const totalBookings = bookings.length;
        const totalUsers = users.length;
        const availableRooms = rooms.filter(r => r.status === 'available').length;
        
        // Update stat cards
        document.getElementById('totalRooms').innerText = totalRooms;
        document.getElementById('totalBookings').innerText = totalBookings;
        document.getElementById('totalUsers').innerText = totalUsers;
        document.getElementById('availableRooms').innerText = availableRooms;
        
        // Load recent bookings
        loadRecentBookings();
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

async function loadRecentBookings() {
    try {
        const response = await fetch(`${API_URL}/bookings`);
        const bookings = await response.json();
        
        const tableBody = document.getElementById('recentBookingsTable');
        
        if (bookings.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No bookings found</td></tr>';
            return;
        }
        
        // Show only last 5 bookings
        const recentBookings = bookings.slice(-5).reverse();
        
        tableBody.innerHTML = recentBookings.map(booking => `
            <tr>
                <td>${booking.booking_id}</td>
                <td>${booking.user_name || 'N/A'}</td>
                <td>${booking.room_type || 'N/A'}</td>
                <td>${new Date(booking.check_in).toLocaleDateString()}</td>
                <td>${new Date(booking.check_out).toLocaleDateString()}</td>
                <td><span style="background: ${booking.status === 'confirmed' ? '#10B981' : booking.status === 'cancelled' ? '#EF4444' : '#F59E0B'}; color: white; padding: 5px 10px; border-radius: 20px; font-size: 12px;">${booking.status}</span></td>
            </tr>
        `).join('');
        
    } catch (error) {
        console.error('Error loading recent bookings:', error);
    }
}

// ========== ROOMS PAGE FUNCTIONS ==========
async function loadRooms() {
    try {
        const response = await fetch(`${API_URL}/rooms`);
        const rooms = await response.json();
        
        const tableBody = document.getElementById('roomsTable');
        if (!tableBody) return;
        
        if (rooms.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No rooms found</td></tr>';
            return;
        }
        
        tableBody.innerHTML = rooms.map(room => `
            <tr>
                <td>${room.room_id}</td>
                <td>${room.room_type}</td>
                <td>₱${parseInt(room.price).toLocaleString()}</td>
                <td><span style="background: ${room.status === 'available' ? '#10B981' : '#EF4444'}; color: white; padding: 5px 10px; border-radius: 20px; font-size: 12px;">${room.status}</span></td>
                <td>
                    <button class="btn-edit" onclick="editRoom(${room.room_id})">Edit</button>
                    <button class="btn-delete" onclick="deleteRoom(${room.room_id})">Delete</button>
                </td>
            </tr>
        `).join('');
        
    } catch (error) {
        console.error('Error loading rooms:', error);
    }
}

// ========== CHECK AUTH ==========
function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user && !window.location.href.includes('index.html')) {
        window.location.href = 'index.html';
    }
}

// ========== LOGOUT ==========
document.getElementById('logoutLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('user');
    window.location.href = 'index.html';
});

// ========== RUN ON PAGE LOAD ==========
if (window.location.pathname.includes('dashboard.html')) {
    checkAuth();
    loadDashboard();
}

if (window.location.pathname.includes('rooms.html')) {
    checkAuth();
    loadRooms();
}