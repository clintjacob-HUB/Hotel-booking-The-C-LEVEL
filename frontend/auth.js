// Authentication Checker
function checkAuth() {
    const user = localStorage.getItem('loggedInUser');
    
    if (!user) {
        // Not logged in, redirect to login page
        window.location.href = 'index.html';
        return null;
    }
    
    const userData = JSON.parse(user);
    
    // Check if user has permission for admin pages
    const adminPages = ['rooms.html', 'bookings.html', 'customers.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (adminPages.includes(currentPage) && userData.role !== 'admin') {
        alert('Access denied! Admin only area.');
        window.location.href = 'dashboard.html';
        return null;
    }
    
    return userData;
}

// Logout function
function logout() {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'index.html';
}

// Display user info in sidebar
function displayUserInfo() {
    const user = localStorage.getItem('loggedInUser');
    if (user) {
        const userData = JSON.parse(user);
        const userInfoElement = document.getElementById('userInfo');
        if (userInfoElement) {
            userInfoElement.innerHTML = `
                <div class="admin-avatar">${userData.name.charAt(0)}</div>
                <div>
                    <div style="font-weight: 600;">${userData.name}</div>
                    <div style="font-size: 12px; color: #7f8c8d;">${userData.role}</div>
                </div>
            `;
        }
    }
}

// Run auth check on page load
if (window.location.pathname.includes('.html') && !window.location.pathname.includes('index.html')) {
    checkAuth();
}