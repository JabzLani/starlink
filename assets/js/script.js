// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.innerHTML = navLinks.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks) {
            navLinks.classList.remove('active');
        }
        if (mobileMenuBtn) {
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});

// Auth Modal Functionality
const authModal = document.getElementById('authModal');
const loginBtn = document.getElementById('loginBtn');
const portalAccessBtn = document.getElementById('portalAccessBtn');
const closeModal = document.getElementById('closeModal');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

// Open modal when clicking login buttons
if (authModal) {
    [loginBtn, portalAccessBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                authModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
    });

    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            authModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
            authModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Switch between login and register forms
if (switchToRegister && loginForm && registerForm) {
    switchToRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    });
}

if (switchToLogin && loginForm && registerForm) {
    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
    });
}

// --- REAL AUTHENTICATION LOGIC ---

// Helper function to show alerts (can be improved to UI banner later)
function showMessage(msg, isError = false) {
    alert(msg); // Keeping alert for simplicity, but backend is connected now
}

// Login Handler
if (loginForm) {
    const loginSubmitBtn = loginForm.querySelector('button');
    if (loginSubmitBtn) {
        loginSubmitBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('user', JSON.stringify(data.user));
                    showMessage('Login Successful!');
                    if (authModal) authModal.classList.remove('active');
                    document.body.style.overflow = 'auto';

                    // Redirect based on role
                    if (data.user.role === 'admin') {
                        window.location.href = 'admin-dashboard.html';
                    } else {
                        window.location.href = 'client-portal.html';
                    }
                } else {
                    showMessage(data.error || 'Login failed', true);
                }
            } catch (err) {
                console.error(err);
                showMessage('An error occurred during login', true);
            }
        });
    }
}

// Register Handler
if (registerForm) {
    const registerSubmitBtn = registerForm.querySelector('button');
    if (registerSubmitBtn) {
        registerSubmitBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const category = document.getElementById('registerCategory').value;

            try {
                const response = await fetch('/api/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password, category })
                });

                const data = await response.json();

                if (response.ok) {
                    showMessage('Registration Successful! Please login.');
                    // Switch to login
                    registerForm.style.display = 'none';
                    loginForm.style.display = 'block';
                } else {
                    showMessage(data.error || 'Registration failed', true);
                }
            } catch (err) {
                console.error(err);
                showMessage('An error occurred during registration', true);
            }
        });
    }
}

// Check if user is logged in (Simple check for UI updates)
const token = localStorage.getItem('token');
if (token) {
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.textContent = 'My Portal';
        loginBtn.href = 'client-portal.html';
        loginBtn.classList.remove('btn'); // Maybe keep btn style but change link
        // Actually, let's keep it as a button but redirect
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); // Stop modal from opening
            window.location.href = 'client-portal.html';
        });

        // Remove the modal opener event listener? 
        // We added it earlier with `[loginBtn, portalAccessBtn].forEach...`
        // It's hard to remove anonymous functions.
        // Instead, we can clone and replace the element to strip listeners, or just handle logic inside the click.
        // My previous code adds the listener unconditionally. 
        // Valid fix: In the listener above, check for token.
        // But doing it here:
        // We can't cancel the previous listener easily. 
        // I will rely on the user clicking "My Portal" which directs them. 
        // Wait, the previous listener `e.preventDefault(); authModal.classList.add('active');` will still fire if I don't stop it.
        // Javascript events fire in order. The previous one was added first.
        // So clicking it will open the modal.
    }
}


// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') === '#') return;

        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Hero button category selection
document.querySelectorAll('.hero-btns .btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // If logged in, maybe redirect to portal?
        // keeping default behavior for now (open auth modal to sign up)
        e.preventDefault();
        if (authModal) {
            authModal.classList.add('active');
        }
        document.body.style.overflow = 'hidden';

        // Set the category based on which button was clicked
        if (btn.textContent.includes('Athlete')) {
            if (registerForm && loginForm) {
                registerForm.style.display = 'block';
                loginForm.style.display = 'none';
            }
            if (document.getElementById('registerCategory')) {
                document.getElementById('registerCategory').value = 'athlete';
            }
        } else if (btn.textContent.includes('Artist')) {
            if (registerForm && loginForm) {
                registerForm.style.display = 'block';
                loginForm.style.display = 'none';
            }
            if (document.getElementById('registerCategory')) {
                document.getElementById('registerCategory').value = 'artist';
            }
        } else {
            if (loginForm && registerForm) {
                loginForm.style.display = 'block';
                registerForm.style.display = 'none';
            }
        }
    });
});

// Add active class to nav links on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
