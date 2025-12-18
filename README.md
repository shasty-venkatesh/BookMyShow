# BookMyShow Clone - Movie Ticket Booking System

A full-stack movie ticket booking application inspired by BookMyShow, built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

### User Features
- 🎬 Browse movies with search functionality
- 🎭 View movie details, cast, and showtimes
- 🎫 Select seats and book tickets
- 📱 User authentication (Register/Login)
- 📋 View booking history
- 🗓️ Check shows by date

### Technical Features
- RESTful API architecture
- MongoDB database with Mongoose ODM
- Real-time seat availability tracking
- Secure password hashing with bcrypt
- JWT-based authentication
- Responsive UI design

## Database Schema

### Collections
1. **Users** - User accounts and authentication
2. **Movies** - Movie information (title, genre, cast, etc.)
3. **Theaters** - Theater details with multiple screens
4. **Shows** - Movie shows with timing and pricing
5. **Bookings** - Ticket bookings with seat details

## Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **MongoDB Compass** (Optional but recommended) - [Download](https://www.mongodb.com/try/download/compass)

## Installation & Setup

### 1. Install Dependencies

```powershell
npm install
```

### 2. Configure MongoDB

#### Option A: Using MongoDB Compass (Recommended)
1. Open MongoDB Compass
2. Click "New Connection"
3. Use connection string: `mongodb://localhost:27017`
4. Click "Connect"
5. The database `bookmyshow` will be created automatically when you run the seed script

#### Option B: Using MongoDB Shell
```powershell
# Start MongoDB service
# The database will be created automatically
```

### 3. Environment Configuration

The `.env` file is already created with default settings:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookmyshow
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

**Important:** Change the `JWT_SECRET` in production!

### 4. Seed the Database

Run the seed script to populate sample data:

```powershell
npm run seed
```

This will create:
- 5 sample movies (Avatar 2, Pathaan, The Batman, Jawan, Oppenheimer)
- 3 theaters with multiple screens
- Multiple shows for the next 7 days
- 1 sample user account

**Sample User Credentials:**
- Email: `john@example.com`
- Password: `password123`

### 5. Start the Server

```powershell
npm start
```

Or for development with auto-restart:

```powershell
npm run dev
```

The server will start on `http://localhost:5000`

### 6. Open the Application

Open your browser and navigate to:
```
http://localhost:5000
```

## Using MongoDB Compass

### View Your Data

1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Select the `bookmyshow` database
4. You'll see 5 collections:
   - `movies` - All movie data
   - `theaters` - Theater and screen information
   - `shows` - Show timings and seat availability
   - `bookings` - User bookings
   - `users` - User accounts

### Query Examples in Compass

**Find all movies:**
```json
{}
```

**Find movies by genre:**
```json
{ "genre": "Action" }
```

**Find available shows:**
```json
{ "isActive": true, "showTime": { "$gte": new Date() } }
```

**Find bookings for a specific user:**
```json
{ "user": ObjectId("your-user-id-here") }
```

## API Endpoints

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get movie by ID
- `GET /api/movies/search/:query` - Search movies
- `POST /api/movies` - Create movie (Admin)
- `PUT /api/movies/:id` - Update movie (Admin)
- `DELETE /api/movies/:id` - Delete movie (Admin)

### Theaters
- `GET /api/theaters` - Get all theaters
- `GET /api/theaters/city/:city` - Get theaters by city
- `GET /api/theaters/:id` - Get theater by ID
- `POST /api/theaters` - Create theater (Admin)
- `PUT /api/theaters/:id` - Update theater (Admin)

### Shows
- `GET /api/shows` - Get all shows
- `GET /api/shows/movie/:movieId` - Get shows by movie
- `GET /api/shows/theater/:theaterId` - Get shows by theater
- `GET /api/shows/movie/:movieId/date/:date` - Get shows by movie and date
- `GET /api/shows/:id` - Get show details
- `POST /api/shows` - Create show (Admin)
- `PUT /api/shows/:id` - Update show (Admin)

### Bookings
- `GET /api/bookings/user/:userId` - Get user bookings
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id/status` - Update booking status
- `DELETE /api/bookings/:id` - Cancel booking

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

## Project Structure

```
movie-ticket/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   ├── User.js             # User schema
│   ├── Movie.js            # Movie schema
│   ├── Theater.js          # Theater schema
│   ├── Show.js             # Show schema
│   └── Booking.js          # Booking schema
├── routes/
│   ├── users.js            # User routes
│   ├── movies.js           # Movie routes
│   ├── theaters.js         # Theater routes
│   ├── shows.js            # Show routes
│   └── bookings.js         # Booking routes
├── public/
│   ├── index.html          # Frontend HTML
│   ├── styles.css          # Styles
│   └── app.js              # Frontend JavaScript
├── .env                    # Environment variables
├── server.js               # Express server
├── seed.js                 # Database seeder
└── package.json            # Dependencies
```

## Testing the Application

### 1. Register/Login
- Click "Login" button
- Register a new account or use sample credentials
- Email: `john@example.com`
- Password: `password123`

### 2. Browse Movies
- View all available movies on the home page
- Click on any movie to see details

### 3. Book Tickets
- Select a movie
- Choose a date
- Pick a show time
- Select your seats (up to 10)
- Confirm booking

### 4. View Bookings
- Click "My Bookings" to see your booking history
- View booking details and status

## Troubleshooting

### MongoDB Connection Issues
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running. Start MongoDB service or use MongoDB Compass.

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the PORT in `.env` file or kill the process using port 5000.

### Missing Dependencies
```
Error: Cannot find module 'express'
```
**Solution:** Run `npm install` to install all dependencies.

## Future Enhancements

- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] QR code for tickets
- [ ] Admin dashboard
- [ ] Movie reviews and ratings
- [ ] Food and beverage ordering
- [ ] Seat recommendations
- [ ] Mobile app version

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT, bcryptjs
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Tools:** MongoDB Compass

## License

This is an educational project created for learning purposes.

## Support

For issues or questions, please check the troubleshooting section or review the code comments.

---

**Happy Booking! 🎬🎉**
