
document.addEventListener('DOMContentLoaded', () => {
    // 1. Check Authentication
    const token = localStorage.getItem('token');

    if (!token) {
        // Not logged in, redirect to login
        window.location.href = 'index.html';
        return;
    }

    // 2. Fetch User Data
    fetchUserData(token);

    // 3. Setup Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = 'index.html';
        });
    }
});

async function fetchUserData(token) {
    try {
        const response = await fetch('/api/me', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const data = await response.json();
            updateUI(data.user);
        } else {
            // Token might be expired or invalid
            console.error('Failed to fetch user data');
            localStorage.removeItem('token');
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function updateUI(user) {
    // Update Header
    const headerUserName = document.getElementById('headerUserName');
    const headerUserRole = document.getElementById('headerUserRole');
    const headerInfo = document.getElementById('userHeaderInfo');
    const headerAvatar = document.getElementById('headerUserAvatar');

    if (headerUserName) headerUserName.textContent = user.name;
    if (headerUserRole) headerUserRole.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    if (headerInfo) headerInfo.style.display = 'block';

    // Set avatar initials
    if (headerAvatar && user.name) {
        const initials = user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        headerAvatar.textContent = initials;
        headerAvatar.style.fontSize = '14px';
    }

    // Update Welcome Message
    const welcomeMessage = document.getElementById('welcomeMessage');
    if (welcomeMessage) {
        welcomeMessage.textContent = `Welcome back, ${user.name.split(' ')[0]}!`;
    }
}
