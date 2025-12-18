const mongoose = require('mongoose');
const connectDB = require('./config/database');
const Movie = require('./models/Movie');
const Theater = require('./models/Theater');
const Show = require('./models/Show');
const User = require('./models/User');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await Movie.deleteMany({});
    await Theater.deleteMany({});
    await Show.deleteMany({});
    await User.deleteMany({});

    // Create sample movies
    console.log('Creating movies...');
    const movies = await Movie.insertMany([
      {
        title: 'Avatar: The Way of Water',
        description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na\'vi race to protect their home.',
        genre: ['Action', 'Adventure', 'Sci-Fi'],
        language: ['English', 'Hindi', 'Tamil'],
        duration: 192,
        releaseDate: new Date('2023-12-16'),
        rating: 'U/A',
        posterUrl: 'https://via.placeholder.com/300x450/0077BE/FFFFFF?text=Avatar+2',
        cast: [
          { name: 'Sam Worthington', role: 'Jake Sully' },
          { name: 'Zoe Saldana', role: 'Neytiri' },
          { name: 'Sigourney Weaver', role: 'Dr. Grace Augustine' }
        ],
        director: 'James Cameron'
      },
      {
        title: 'Pathaan',
        description: 'An Indian spy takes on the leader of a group of mercenaries who have nefarious plans to target his homeland.',
        genre: ['Action', 'Thriller'],
        language: ['Hindi', 'English'],
        duration: 146,
        releaseDate: new Date('2023-01-25'),
        rating: 'U/A',
        posterUrl: 'https://via.placeholder.com/300x450/DC143C/FFFFFF?text=Pathaan',
        cast: [
          { name: 'Shah Rukh Khan', role: 'Pathaan' },
          { name: 'Deepika Padukone', role: 'Rubina' },
          { name: 'John Abraham', role: 'Jim' }
        ],
        director: 'Siddharth Anand'
      },
      {
        title: 'The Batman',
        description: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city\'s hidden corruption and question his family\'s involvement.',
        genre: ['Action', 'Crime', 'Drama'],
        language: ['English', 'Hindi'],
        duration: 176,
        releaseDate: new Date('2022-03-04'),
        rating: 'U/A',
        posterUrl: 'https://via.placeholder.com/300x450/000000/FFFFFF?text=The+Batman',
        cast: [
          { name: 'Robert Pattinson', role: 'Batman' },
          { name: 'Zoë Kravitz', role: 'Catwoman' },
          { name: 'Paul Dano', role: 'Riddler' }
        ],
        director: 'Matt Reeves'
      },
      {
        title: 'Jawan',
        description: 'A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in the society.',
        genre: ['Action', 'Thriller'],
        language: ['Hindi', 'Tamil', 'Telugu'],
        duration: 169,
        releaseDate: new Date('2023-09-07'),
        rating: 'U/A',
        posterUrl: 'https://via.placeholder.com/300x450/8B0000/FFFFFF?text=Jawan',
        cast: [
          { name: 'Shah Rukh Khan', role: 'Azad' },
          { name: 'Nayanthara', role: 'Narmada' },
          { name: 'Vijay Sethupathi', role: 'Kaalie' }
        ],
        director: 'Atlee'
      },
      {
        title: 'Oppenheimer',
        description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
        genre: ['Biography', 'Drama', 'History'],
        language: ['English', 'Hindi'],
        duration: 180,
        releaseDate: new Date('2023-07-21'),
        rating: 'A',
        posterUrl: 'https://via.placeholder.com/300x450/FF6347/FFFFFF?text=Oppenheimer',
        cast: [
          { name: 'Cillian Murphy', role: 'J. Robert Oppenheimer' },
          { name: 'Emily Blunt', role: 'Kitty Oppenheimer' },
          { name: 'Robert Downey Jr.', role: 'Lewis Strauss' }
        ],
        director: 'Christopher Nolan'
      }
    ]);

    // Create sample theaters
    console.log('Creating theaters...');
    const theaters = await Theater.insertMany([
      {
        name: 'PVR Cinemas - Phoenix Mall',
        location: {
          address: 'Phoenix Mall, Velachery Main Road',
          city: 'Chennai',
          state: 'Tamil Nadu',
          pincode: '600042'
        },
        screens: [
          {
            screenNumber: 1,
            screenName: 'Gold Class',
            totalSeats: 150,
            seatLayout: {
              rows: 10,
              seatsPerRow: 15,
              seatTypes: [
                { type: 'Premium', price: 400, rows: ['A', 'B', 'C'] },
                { type: 'Gold', price: 300, rows: ['D', 'E', 'F', 'G'] },
                { type: 'Silver', price: 200, rows: ['H', 'I', 'J'] }
              ]
            }
          },
          {
            screenNumber: 2,
            screenName: 'IMAX',
            totalSeats: 150,
            seatLayout: {
              rows: 10,
              seatsPerRow: 15,
              seatTypes: [
                { type: 'Premium', price: 500, rows: ['A', 'B', 'C'] },
                { type: 'Gold', price: 350, rows: ['D', 'E', 'F', 'G'] },
                { type: 'Silver', price: 250, rows: ['H', 'I', 'J'] }
              ]
            }
          }
        ],
        facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'AC', 'Dolby Atmos']
      },
      {
        name: 'INOX Multiplex - Marina Mall',
        location: {
          address: 'Marina Mall, Beach Road',
          city: 'Chennai',
          state: 'Tamil Nadu',
          pincode: '600001'
        },
        screens: [
          {
            screenNumber: 1,
            screenName: 'Insignia',
            totalSeats: 150,
            seatLayout: {
              rows: 10,
              seatsPerRow: 15,
              seatTypes: [
                { type: 'Premium', price: 450, rows: ['A', 'B', 'C'] },
                { type: 'Gold', price: 320, rows: ['D', 'E', 'F', 'G'] },
                { type: 'Silver', price: 220, rows: ['H', 'I', 'J'] }
              ]
            }
          }
        ],
        facilities: ['Parking', 'Food Court', 'AC', '3D']
      },
      {
        name: 'Cinepolis - Forum Mall',
        location: {
          address: 'Forum Mall, OMR Road',
          city: 'Chennai',
          state: 'Tamil Nadu',
          pincode: '600096'
        },
        screens: [
          {
            screenNumber: 1,
            screenName: 'Premium',
            totalSeats: 150,
            seatLayout: {
              rows: 10,
              seatsPerRow: 15,
              seatTypes: [
                { type: 'Premium', price: 380, rows: ['A', 'B', 'C'] },
                { type: 'Gold', price: 280, rows: ['D', 'E', 'F', 'G'] },
                { type: 'Silver', price: 180, rows: ['H', 'I', 'J'] }
              ]
            }
          }
        ],
        facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'AC', 'Dolby Atmos', '4DX']
      }
    ]);

    // Create sample shows
    console.log('Creating shows...');
    const shows = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let day = 0; day < 7; day++) {
      const showDate = new Date(today);
      showDate.setDate(showDate.getDate() + day);

      const showTimes = [
        { hour: 10, minute: 0 },
        { hour: 13, minute: 30 },
        { hour: 17, minute: 0 },
        { hour: 20, minute: 30 }
      ];

      for (const movie of movies) {
        for (const theater of theaters) {
          for (const screen of theater.screens) {
            // Create 2 shows per screen per day
            for (let i = 0; i < 2; i++) {
              const timeSlot = showTimes[Math.floor(Math.random() * showTimes.length)];
              const showTime = new Date(showDate);
              showTime.setHours(timeSlot.hour, timeSlot.minute);

              const endTime = new Date(showTime);
              endTime.setMinutes(endTime.getMinutes() + movie.duration);

              // Initialize all seats as available
              const availableSeats = {};
              for (let row = 0; row < screen.seatLayout.rows; row++) {
                const rowLetter = String.fromCharCode(65 + row);
                for (let seat = 1; seat <= screen.seatLayout.seatsPerRow; seat++) {
                  availableSeats[`${rowLetter}${seat}`] = true;
                }
              }

              shows.push({
                movie: movie._id,
                theater: theater._id,
                screenNumber: screen.screenNumber,
                showTime,
                endTime,
                language: movie.language[0],
                format: screen.screenName.includes('IMAX') ? 'IMAX' : 
                        screen.screenName.includes('4DX') ? '4DX' : '2D',
                pricing: screen.seatLayout.seatTypes.map(st => ({
                  seatType: st.type,
                  price: st.price
                })),
                availableSeats,
                totalSeats: screen.totalSeats,
                bookedSeats: 0
              });
            }
          }
        }
      }
    }

    await Show.insertMany(shows);

    // Create a sample user
    console.log('Creating sample user...');
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      phone: '+91 9876543210'
    });

    console.log('✅ Database seeded successfully!');
    console.log(`Created ${movies.length} movies`);
    console.log(`Created ${theaters.length} theaters`);
    console.log(`Created ${shows.length} shows`);
    console.log('\nSample User Credentials:');
    console.log('Email: john@example.com');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
