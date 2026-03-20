// database/seed-data.js
const mongoose = require('mongoose');
require('dotenv').config({ path: '../backend/.env' });

const { User, Artist, Album, Song, Playlist } = require('../backend/src/models');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL || 'mongodb://localhost:27017/somkng');
    console.log('✓ Connected to MongoDB');
  } catch (error) {
    console.error('✗ Database connection failed:', error.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Clear existing data
    await User.deleteMany({});
    await Artist.deleteMany({});
    await Album.deleteMany({});
    await Song.deleteMany({});
    await Playlist.deleteMany({});
    console.log('✓ Cleared existing data');

    // ==================== CREATE ARTISTS ====================
    const artists = await Artist.insertMany([
      {
        name: 'The Midnight Sound',
        bio: 'Electronic music producer creating atmospheric soundscapes',
        image: 'https://via.placeholder.com/300?text=Midnight',
        followers: 15000
      },
      {
        name: 'Luna Wave',
        bio: 'Indie pop artist with dreamy vocals',
        image: 'https://via.placeholder.com/300?text=LunaWave',
        followers: 28000
      },
      {
        name: 'Jazz Chronicles',
        bio: 'Modern jazz ensemble pushing boundaries',
        image: 'https://via.placeholder.com/300?text=Jazz',
        followers: 12000
      },
      {
        name: 'Electric Dreams',
        bio: 'Synthwave pioneer from the future',
        image: 'https://via.placeholder.com/300?text=Electric',
        followers: 35000
      },
      {
        name: 'Acoustic Soul',
        bio: 'Singer-songwriter with powerful emotion',
        image: 'https://via.placeholder.com/300?text=Soul',
        followers: 22000
      }
    ]);
    console.log(`✓ Created ${artists.length} artists`);

    // ==================== CREATE ALBUMS ====================
    const albums = await Album.insertMany([
      {
        title: 'Neon Nights',
        artist: artists[0]._id,
        genre: 'Electronic',
        releaseDate: new Date('2023-01-15'),
        coverImage: 'https://via.placeholder.com/300?text=Neon+Nights'
      },
      {
        title: 'Dreamy Horizons',
        artist: artists[1]._id,
        genre: 'Indie Pop',
        releaseDate: new Date('2023-06-20'),
        coverImage: 'https://via.placeholder.com/300?text=Dreamy'
      },
      {
        title: 'Modern Jazz Tales',
        artist: artists[2]._id,
        genre: 'Jazz',
        releaseDate: new Date('2023-03-10'),
        coverImage: 'https://via.placeholder.com/300?text=Jazz+Tales'
      },
      {
        title: 'Future Sounds',
        artist: artists[3]._id,
        genre: 'Synthwave',
        releaseDate: new Date('2023-09-05'),
        coverImage: 'https://via.placeholder.com/300?text=Future'
      }
    ]);
    console.log(`✓ Created ${albums.length} albums`);

    // ==================== CREATE SONGS ====================
    const songs = await Song.insertMany([
      {
        title: 'Midnight Echo',
        artist: artists[0]._id,
        album: albums[0]._id,
        duration: 240,
        genre: 'Electronic',
        explicit: false,
        releaseDate: new Date('2023-01-15'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Midnight+Echo',
        streams: 15420,
        popularity: 78
      },
      {
        title: 'Electric Dreams',
        artist: artists[0]._id,
        album: albums[0]._id,
        duration: 280,
        genre: 'Electronic',
        explicit: false,
        releaseDate: new Date('2023-01-20'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Electric+Dreams',
        streams: 12850,
        popularity: 72
      },
      {
        title: 'Starlight',
        artist: artists[1]._id,
        album: albums[1]._id,
        duration: 210,
        genre: 'Indie Pop',
        explicit: false,
        releaseDate: new Date('2023-06-20'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Starlight',
        streams: 28500,
        popularity: 85
      },
      {
        title: 'Dreamy Vision',
        artist: artists[1]._id,
        album: albums[1]._id,
        duration: 195,
        genre: 'Indie Pop',
        explicit: false,
        releaseDate: new Date('2023-06-25'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Dreamy+Vision',
        streams: 19200,
        popularity: 81
      },
      {
        title: 'Smooth Jazz',
        artist: artists[2]._id,
        album: albums[2]._id,
        duration: 320,
        genre: 'Jazz',
        explicit: false,
        releaseDate: new Date('2023-03-10'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Smooth+Jazz',
        streams: 8900,
        popularity: 68
      },
      {
        title: 'Blue Hours',
        artist: artists[2]._id,
        album: albums[2]._id,
        duration: 290,
        genre: 'Jazz',
        explicit: false,
        releaseDate: new Date('2023-03-15'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Blue+Hours',
        streams: 7650,
        popularity: 65
      },
      {
        title: 'Neon Lights',
        artist: artists[3]._id,
        album: albums[3]._id,
        duration: 250,
        genre: 'Synthwave',
        explicit: false,
        releaseDate: new Date('2023-09-05'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Neon+Lights',
        streams: 32100,
        popularity: 88
      },
      {
        title: 'Cyber Highway',
        artist: artists[3]._id,
        album: albums[3]._id,
        duration: 270,
        genre: 'Synthwave',
        explicit: false,
        releaseDate: new Date('2023-09-10'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Cyber+Highway',
        streams: 25600,
        popularity: 84
      },
      {
        title: 'Soul Whisper',
        artist: artists[4]._id,
        album: null,
        duration: 200,
        genre: 'Soul',
        explicit: false,
        releaseDate: new Date('2023-07-01'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Soul+Whisper',
        streams: 19800,
        popularity: 79
      },
      {
        title: 'Rhythm of Life',
        artist: artists[4]._id,
        album: null,
        duration: 240,
        genre: 'Soul',
        explicit: false,
        releaseDate: new Date('2023-07-08'),
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
        coverImage: 'https://via.placeholder.com/300?text=Rhythm+Life',
        streams: 16400,
        popularity: 75
      }
    ]);
    console.log(`✓ Created ${songs.length} songs`);

    // Update albums with songs
    albums[0].songs = songs.filter(s => s.artist.equals(artists[0]._id));
    albums[1].songs = songs.filter(s => s.artist.equals(artists[1]._id));
    albums[2].songs = songs.filter(s => s.artist.equals(artists[2]._id));
    albums[3].songs = songs.filter(s => s.artist.equals(artists[3]._id));
    await Album.updateMany({}, { $set: {} }, { multi: true });
    for (const album of albums) {
      await album.save();
    }

    // ==================== CREATE TEST USERS ====================
    const testUsers = await User.insertMany([
      {
        username: 'demo_user',
        email: 'demo@somkng.com',
        password: 'Demo@123456', // Will be hashed
        bio: 'Testing SOMKNG music streaming',
        likedSongs: songs.slice(0, 5).map(s => s._id),
        followers: [],
        following: []
      },
      {
        username: 'music_lover',
        email: 'lover@somkng.com',
        password: 'Music@123456',
        bio: 'All kinds of music',
        likedSongs: songs.slice(2, 7).map(s => s._id),
        followers: [],
        following: []
      }
    ]);
    console.log(`✓ Created ${testUsers.length} test users`);

    // ==================== CREATE SAMPLE PLAYLISTS ====================
    const playlists = await Playlist.insertMany([
      {
        name: 'Chill Vibes',
        description: 'Relaxing songs for work or study',
        owner: testUsers[0]._id,
        songs: songs.slice(0, 4).map(s => s._id),
        isPublic: true,
        followers: [testUsers[1]._id]
      },
      {
        name: 'Party Mix',
        description: 'High energy tracks for parties',
        owner: testUsers[0]._id,
        songs: songs.slice(4, 8).map(s => s._id),
        isPublic: true,
        followers: []
      },
      {
        name: 'My Favorites',
        description: 'Personal collection of favorite songs',
        owner: testUsers[1]._id,
        songs: [songs[2]._id, songs[5]._id, songs[8]._id],
        isPublic: false,
        followers: []
      }
    ]);
    console.log(`✓ Created ${playlists.length} playlists`);

    console.log('\n✅ Database seeding completed successfully!\n');
    console.log('Test User Credentials:');
    console.log('  Email: demo@somkng.com');
    console.log('  Password: Demo@123456');
    console.log('\n  Email: lover@somkng.com');
    console.log('  Password: Music@123456\n');

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('✓ Database connection closed');
  }
};

// Run seeding
connectDB().then(seedDatabase);
