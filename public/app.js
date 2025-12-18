// API Base URL
const API_URL = 'http://localhost:5000/api';

// Global state
let currentUser = JSON.parse(localStorage.getItem('user')) || null;
let currentToken = localStorage.getItem('token') || null;
let selectedMovie = null;
let selectedShow = null;
let selectedSeats = [];
let selectedDate = new Date();

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateAuthButton();
    loadMovies();
});

// Page Navigation
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}Page`).classList.add('active');

    if (pageName === 'movies') {
        loadMovies();
    } else if (pageName === 'bookings') {
        if (!currentUser) {
            alert('Please login to view bookings');
            showPage('login');
        } else {
            loadUserBookings();
        }
    }
}

function goBack() {
    if (selectedShow) {
        showMovieDetails(selectedMovie._id);
    } else {
        showPage('movies');
    }
}

// Authentication
function updateAuthButton() {
    const loginBtn = document.getElementById('loginBtn');
    if (currentUser) {
        loginBtn.textContent = `Hi, ${currentUser.name}`;
        loginBtn.onclick = logout;
    } else {
        loginBtn.textContent = 'Login';
        loginBtn.onclick = () => showPage('login');
    }
}

function toggleAuth() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authTitle = document.getElementById('authTitle');
    
    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        authTitle.textContent = 'Login';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        authTitle.textContent = 'Register';
    }
}

async function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_URL}/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        
        if (response.ok) {
            currentUser = data.user;
            currentToken = data.token;
            localStorage.setItem('user', JSON.stringify(data.user));
            localStorage.setItem('token', data.token);
            updateAuthButton();
            alert('Login successful!');
            showPage('movies');
        } else {
            alert(data.message || 'Login failed');
        }
    } catch (error) {
        alert('Error logging in: ' + error.message);
    }
}

async function register() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const phone = document.getElementById('regPhone').value;

    try {
        const response = await fetch(`${API_URL}/users/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, phone })
        });

        const data = await response.json();
        
        if (response.ok) {
            currentUser = data.user;
            currentToken = data.token;
            localStorage.setItem('user', JSON.stringify(data.user));
            localStorage.setItem('token', data.token);
            updateAuthButton();
            alert('Registration successful!');
            showPage('movies');
        } else {
            alert(data.message || 'Registration failed');
        }
    } catch (error) {
        alert('Error registering: ' + error.message);
    }
}

function logout() {
    currentUser = null;
    currentToken = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    updateAuthButton();
    showPage('movies');
}

// Movies
async function loadMovies() {
    try {
        const response = await fetch(`${API_URL}/movies`);
        const movies = await response.json();
        displayMovies(movies);
    } catch (error) {
        console.error('Error loading movies:', error);
    }
}

async function searchMovies() {
    const query = document.getElementById('searchInput').value;
    if (!query) {
        loadMovies();
        return;
    }

    try {
        const response = await fetch(`${API_URL}/movies/search/${query}`);
        const movies = await response.json();
        displayMovies(movies);
    } catch (error) {
        console.error('Error searching movies:', error);
    }
}

function displayMovies(movies) {
    const moviesList = document.getElementById('moviesList');
    
    if (movies.length === 0) {
        moviesList.innerHTML = '<p>No movies found.</p>';
        return;
    }

    moviesList.innerHTML = movies.map(movie => `
        <div class="movie-card" onclick="showMovieDetails('${movie._id}')">
            <img src="${movie.posterUrl}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p class="movie-meta">${movie.language.join(', ')} | ${movie.rating}</p>
                <p class="movie-meta">${movie.duration} mins</p>
                <div class="genre-tags">
                    ${movie.genre.map(g => `<span class="tag">${g}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

async function showMovieDetails(movieId) {
    try {
        const response = await fetch(`${API_URL}/movies/${movieId}`);
        selectedMovie = await response.json();
        
        const movieDetails = document.getElementById('movieDetails');
        movieDetails.innerHTML = `
            <div class="movie-header">
                <img src="${selectedMovie.posterUrl}" alt="${selectedMovie.title}">
                <div class="movie-description">
                    <h1>${selectedMovie.title}</h1>
                    <p class="movie-meta">${selectedMovie.language.join(', ')} | ${selectedMovie.rating} | ${selectedMovie.duration} mins</p>
                    <div class="genre-tags">
                        ${selectedMovie.genre.map(g => `<span class="tag">${g}</span>`).join('')}
                    </div>
                    <p style="margin-top: 20px;">${selectedMovie.description}</p>
                    ${selectedMovie.director ? `<p style="margin-top: 10px;"><strong>Director:</strong> ${selectedMovie.director}</p>` : ''}
                    ${selectedMovie.cast && selectedMovie.cast.length > 0 ? `
                        <div class="cast-list">
                            <strong>Cast:</strong>
                            ${selectedMovie.cast.map(c => `<span class="cast-member">${c.name} (${c.role})</span>`).join(', ')}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;

        generateDateSelector();
        loadShows(movieId, selectedDate);
        showPage('movieDetails');
    } catch (error) {
        console.error('Error loading movie details:', error);
    }
}

function generateDateSelector() {
    const dateSelector = document.getElementById('dateSelector');
    const dates = [];
    
    for (let i = 0; i < 7; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        dates.push(date);
    }

    dateSelector.innerHTML = dates.map((date, index) => `
        <button class="date-btn ${index === 0 ? 'active' : ''}" 
                onclick="selectDate('${date.toISOString()}')">
            ${date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </button>
    `).join('');
}

function selectDate(dateString) {
    selectedDate = new Date(dateString);
    document.querySelectorAll('.date-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    loadShows(selectedMovie._id, selectedDate);
}

async function loadShows(movieId, date) {
    try {
        const dateStr = date.toISOString().split('T')[0];
        const response = await fetch(`${API_URL}/shows/movie/${movieId}/date/${dateStr}`);
        const shows = await response.json();
        
        // Group shows by theater
        const theaterGroups = {};
        shows.forEach(show => {
            const theaterId = show.theater._id;
            if (!theaterGroups[theaterId]) {
                theaterGroups[theaterId] = {
                    theater: show.theater,
                    shows: []
                };
            }
            theaterGroups[theaterId].shows.push(show);
        });

        const showsList = document.getElementById('showsList');
        
        if (Object.keys(theaterGroups).length === 0) {
            showsList.innerHTML = '<p>No shows available for this date.</p>';
            return;
        }

        showsList.innerHTML = Object.values(theaterGroups).map(group => `
            <div class="theater-shows">
                <h4>${group.theater.name}</h4>
                <p style="color: #666; font-size: 14px;">${group.theater.location.address}, ${group.theater.location.city}</p>
                <div class="show-times">
                    ${group.shows.map(show => `
                        <button class="show-time-btn" onclick="selectShow('${show._id}')">
                            ${new Date(show.showTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            <br>
                            <small>${show.format} - ${show.language}</small>
                        </button>
                    `).join('')}
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading shows:', error);
    }
}

async function selectShow(showId) {
    if (!currentUser) {
        alert('Please login to book tickets');
        showPage('login');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/shows/${showId}`);
        selectedShow = await response.json();
        selectedSeats = [];
        
        const showInfo = document.getElementById('showInfo');
        showInfo.innerHTML = `
            <h3>${selectedShow.movie.title}</h3>
            <p>${selectedShow.theater.name} - Screen ${selectedShow.screenNumber}</p>
            <p>${new Date(selectedShow.showTime).toLocaleString()} | ${selectedShow.format} - ${selectedShow.language}</p>
        `;

        generateSeatLayout();
        updateBookingSummary();
        showPage('seatSelection');
    } catch (error) {
        console.error('Error loading show:', error);
    }
}

function generateSeatLayout() {
    const seatLayout = document.getElementById('seatLayout');
    const rows = 10;
    const seatsPerRow = 15;

    let html = '';
    for (let i = 0; i < rows; i++) {
        const rowLetter = String.fromCharCode(65 + i);
        html += '<div class="seat-row">';
        html += `<span class="row-label">${rowLetter}</span>`;
        
        for (let j = 1; j <= seatsPerRow; j++) {
            const seatNumber = `${rowLetter}${j}`;
            const isBooked = !selectedShow.availableSeats[seatNumber];
            const seatClass = isBooked ? 'booked' : 'available';
            const seatType = i < 3 ? 'premium' : '';
            
            html += `<div class="seat ${seatClass} ${seatType}" 
                         data-seat="${seatNumber}" 
                         onclick="toggleSeat('${seatNumber}', ${isBooked})"></div>`;
        }
        
        html += '</div>';
    }

    seatLayout.innerHTML = html;
}

function toggleSeat(seatNumber, isBooked) {
    if (isBooked) return;

    const seatElement = document.querySelector(`[data-seat="${seatNumber}"]`);
    const seatIndex = selectedSeats.findIndex(s => s.seatNumber === seatNumber);

    if (seatIndex > -1) {
        selectedSeats.splice(seatIndex, 1);
        seatElement.classList.remove('selected');
        seatElement.classList.add('available');
    } else {
        if (selectedSeats.length >= 10) {
            alert('Maximum 10 seats can be selected');
            return;
        }
        
        const row = seatNumber.charCodeAt(0) - 65;
        const seatType = row < 3 ? 'Premium' : row < 7 ? 'Gold' : 'Silver';
        const price = selectedShow.pricing.find(p => p.seatType === seatType)?.price || 200;
        
        selectedSeats.push({ seatNumber, seatType, price });
        seatElement.classList.remove('available');
        seatElement.classList.add('selected');
    }

    updateBookingSummary();
}

function updateBookingSummary() {
    const summary = document.getElementById('bookingSummary');
    const confirmBtn = document.getElementById('confirmBookingBtn');

    if (selectedSeats.length === 0) {
        summary.innerHTML = '<p>No seats selected</p>';
        confirmBtn.disabled = true;
        return;
    }

    const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
    
    summary.innerHTML = `
        <h3>Booking Summary</h3>
        <p><strong>Seats:</strong> ${selectedSeats.map(s => s.seatNumber).join(', ')}</p>
        <p><strong>Number of Seats:</strong> ${selectedSeats.length}</p>
        <p><strong>Total Amount:</strong> ₹${totalAmount}</p>
    `;
    
    confirmBtn.disabled = false;
}

async function confirmBooking() {
    if (selectedSeats.length === 0) return;

    try {
        const response = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentToken}`
            },
            body: JSON.stringify({
                userId: currentUser.id,
                showId: selectedShow._id,
                seats: selectedSeats
            })
        });

        const data = await response.json();
        
        if (response.ok) {
            alert(`Booking Confirmed! Booking ID: ${data.bookingId}`);
            showPage('bookings');
            loadUserBookings();
        } else {
            alert(data.message || 'Booking failed');
        }
    } catch (error) {
        alert('Error confirming booking: ' + error.message);
    }
}

async function loadUserBookings() {
    if (!currentUser) return;

    try {
        const response = await fetch(`${API_URL}/bookings/user/${currentUser.id}`);
        const bookings = await response.json();
        
        const bookingsList = document.getElementById('bookingsList');
        
        if (bookings.length === 0) {
            bookingsList.innerHTML = '<p>No bookings found.</p>';
            return;
        }

        bookingsList.innerHTML = bookings.map(booking => `
            <div class="booking-card">
                <div class="booking-header">
                    <h3>${booking.show.movie.title}</h3>
                    <span class="booking-status status-${booking.bookingStatus.toLowerCase()}">
                        ${booking.bookingStatus}
                    </span>
                </div>
                <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
                <p><strong>Theater:</strong> ${booking.show.theater.name}</p>
                <p><strong>Show Time:</strong> ${new Date(booking.show.showTime).toLocaleString()}</p>
                <p><strong>Seats:</strong> ${booking.seats.map(s => s.seatNumber).join(', ')}</p>
                <p><strong>Total Amount:</strong> ₹${booking.totalAmount}</p>
                <p><strong>Booking Date:</strong> ${new Date(booking.bookingDate).toLocaleDateString()}</p>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading bookings:', error);
    }
}
