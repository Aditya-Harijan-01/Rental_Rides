// API base URL
const API_BASE = '/api';

// Global state
let currentUser = null;
let currentToken = null;

// DOM elements
const authSection = document.getElementById('auth-section');
const userSection = document.getElementById('user-section');
const userInfo = document.getElementById('user-info');
const authForms = document.getElementById('auth-forms');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const dashboard = document.getElementById('dashboard');
const vehiclesSection = document.getElementById('vehicles-section');
const bookingsSection = document.getElementById('bookings-section');
const addVehicleSection = document.getElementById('add-vehicle-section');
const vehicleModal = document.getElementById('vehicle-modal');
const vehicleDetails = document.getElementById('vehicle-details');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
});

// Authentication functions
function checkAuthStatus() {
    const token = localStorage.getItem('token');
    if (token) {
        currentToken = token;
        fetchUserProfile();
    } else {
        showAuthSection();
    }
}

function showAuthSection() {
    authSection.style.display = 'flex';
    userSection.style.display = 'none';
    authForms.style.display = 'block';
    dashboard.style.display = 'none';
}

function showDashboard() {
    authSection.style.display = 'none';
    userSection.style.display = 'flex';
    authForms.style.display = 'none';
    dashboard.style.display = 'block';
    showVehicles();
}

function showLogin() {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
}

function showRegister() {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
}

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
            currentToken = data.data.token;
            localStorage.setItem('token', currentToken);
            window.location.href = '/dashboard';
        } else {
            showError(data.message || 'Login failed');
        }
    } catch (error) {
        showError('Network error. Please try again.');
    }
}

async function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const role = document.getElementById('register-role').value;

    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password, role }),
        });

        const data = await response.json();

        if (response.ok) {
            showSuccess('Registration successful! Please login.');
            showLogin();
        } else {
            showError(data.message || 'Registration failed');
        }
    } catch (error) {
        showError('Network error. Please try again.');
    }
}

async function fetchUserProfile() {
    try {
        const response = await fetch(`${API_BASE}/auth/me`, {
            headers: {
                'Authorization': `Bearer ${currentToken}`,
            },
        });

        if (response.ok) {
            currentUser = await response.json();
            userInfo.textContent = `Welcome, ${currentUser.user.name} (${currentUser.user.role})`;
            showDashboard();

            // Show owner-specific buttons
            if (currentUser.user.role === 'owner') {
                document.getElementById('add-vehicle-btn').style.display = 'inline-block';
            }
        } else {
            logout();
        }
    } catch (error) {
        logout();
    }
}

function logout() {
    currentUser = null;
    currentToken = null;
    localStorage.removeItem('token');
    showAuthSection();
}

// Vehicle functions
async function showVehicles() {
    vehiclesSection.style.display = 'block';
    bookingsSection.style.display = 'none';
    addVehicleSection.style.display = 'none';

    try {
        const response = await fetch(`${API_BASE}/vehicles`);
        const data = await response.json();

        if (response.ok) {
            displayVehicles(data.vehicles || data);
        } else {
            showError('Failed to load vehicles');
        }
    } catch (error) {
        showError('Network error. Please try again.');
    }
}

function displayVehicles(vehicles) {
    const vehiclesList = document.getElementById('vehicles-list');

    if (vehicles.length === 0) {
        vehiclesList.innerHTML = '<p>No vehicles available.</p>';
        return;
    }

    vehiclesList.innerHTML = vehicles.map(vehicle => `
        <div class="vehicle-card">
            <h3>${vehicle.title}</h3>
            <p><strong>Type:</strong> ${vehicle.type}</p>
            <p><strong>Location:</strong> ${vehicle.location}</p>
            <p class="vehicle-price">$${vehicle.pricePerHour}/hour</p>
            <button class="booking-btn" onclick="showVehicleDetails('${vehicle._id}')">View Details & Book</button>
        </div>
    `).join('');
}

function showVehicleDetails(vehicleId) {
    // For now, just show a simple booking form
    // In a real app, you'd fetch vehicle details first
    vehicleDetails.innerHTML = `
        <h2>Book Vehicle</h2>
        <form onsubmit="handleBooking(event, '${vehicleId}')">
            <label for="start-date">Start Date:</label>
            <input type="date" id="start-date" required>

            <label for="end-date">End Date:</label>
            <input type="date" id="end-date" required>

            <button type="submit">Book Now</button>
        </form>
    `;
    vehicleModal.style.display = 'block';
}

function closeModal() {
    vehicleModal.style.display = 'none';
}

async function handleBooking(event, vehicleId) {
    event.preventDefault();

    if (!currentToken) {
        showError('Please login to book a vehicle');
        return;
    }

    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;

    try {
        const response = await fetch(`${API_BASE}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentToken}`,
            },
            body: JSON.stringify({
                vehicleId,
                startTime: startDate,
                endTime: endDate,
            }),
        });

        const data = await response.json();

        if (response.ok) {
            showSuccess('Booking created successfully!');
            closeModal();
            showMyBookings();
        } else {
            showError(data.message || 'Booking failed');
        }
    } catch (error) {
        showError('Network error. Please try again.');
    }
}

async function showMyBookings() {
    if (!currentToken) return;

    vehiclesSection.style.display = 'none';
    bookingsSection.style.display = 'block';
    addVehicleSection.style.display = 'none';

    try {
        const response = await fetch(`${API_BASE}/bookings/my`, {
            headers: {
                'Authorization': `Bearer ${currentToken}`,
            },
        });

        const data = await response.json();

        if (response.ok) {
            displayBookings(data.bookings || data);
        } else {
            showError('Failed to load bookings');
        }
    } catch (error) {
        showError('Network error. Please try again.');
    }
}

function displayBookings(bookings) {
    const bookingsList = document.getElementById('bookings-list');

    if (bookings.length === 0) {
        bookingsList.innerHTML = '<p>No bookings found.</p>';
        return;
    }

    bookingsList.innerHTML = bookings.map(booking => `
        <div class="booking-item">
            <h4>${booking.vehicleId?.title || 'Vehicle'}</h4>
            <p><strong>From:</strong> ${new Date(booking.startTime).toLocaleDateString()}</p>
            <p><strong>To:</strong> ${new Date(booking.endTime).toLocaleDateString()}</p>
            <p><strong>Total:</strong> $${booking.totalPrice}</p>
            <span class="booking-status status-${booking.status.toLowerCase()}">${booking.status}</span>
        </div>
    `).join('');
}

function showAddVehicle() {
    vehiclesSection.style.display = 'none';
    bookingsSection.style.display = 'none';
    addVehicleSection.style.display = 'block';
}

async function handleAddVehicle(event) {
    event.preventDefault();

    if (!currentToken) {
        showError('Please login to add a vehicle');
        return;
    }

    const title = document.getElementById('title').value.trim();
    const selectedType = document.getElementById('type').value;
    const pricePerHour = parseFloat(document.getElementById('pricePerHour').value);
    const location = document.getElementById('location').value.trim();
    const type = selectedType === 'two' ? 'bike' : 'car';

    try {
        const response = await fetch(`${API_BASE}/vehicles`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentToken}`,
            },
            body: JSON.stringify({
                title,
                type,
                pricePerHour,
                location,
            }),
        });

        const data = await response.json();

        if (response.ok) {
            showSuccess('Vehicle added successfully!');
            event.target.reset();
            showVehicles();
        } else {
            showError(data.message || 'Failed to add vehicle');
        }
    } catch (error) {
        showError('Network error. Please try again.');
    }
}

// Utility functions
function showError(message) {
    const existingError = document.querySelector('.error');
    if (existingError) existingError.remove();

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;

    const container = document.querySelector('.container');
    container.insertBefore(errorDiv, container.firstChild);

    setTimeout(() => errorDiv.remove(), 5000);
}

function showSuccess(message) {
    const existingSuccess = document.querySelector('.success');
    if (existingSuccess) existingSuccess.remove();

    const successDiv = document.createElement('div');
    successDiv.className = 'success';
    successDiv.textContent = message;

    const container = document.querySelector('.container');
    container.insertBefore(successDiv, container.firstChild);

    setTimeout(() => successDiv.remove(), 5000);
}
