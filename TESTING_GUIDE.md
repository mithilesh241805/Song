# 🧪 SOMKNG Testing Guide

Complete testing strategies and examples for backend and frontend.

---

## 🔬 Backend Testing

### Unit Tests with Jest

```bash
# Install testing dependencies
cd backend
npm install --save-dev jest supertest @testing-library/jest-dom

# Add test script to package.json
"test": "jest --watch"
```

### Authentication Tests

```javascript
// backend/tests/auth.test.js
const request = require('supertest');
const app = require('../src/server');
const { User } = require('../src/models');

describe('Authentication', () => {
  beforeEach(async () => {
    // Clear database before each test
    await User.deleteMany({});
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'Test@123456',
          confirmPassword: 'Test@123456'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.user.email).toBe('test@example.com');
      expect(res.body.token).toBeDefined();
    });

    it('should reject duplicate email', async () => {
      await request(app)
        .post('/api/auth/register')
        .send({
          username: 'user1',
          email: 'test@example.com',
          password: 'Test@123456',
          confirmPassword: 'Test@123456'
        });

      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'user2',
          email: 'test@example.com',
          password: 'Test@123456',
          confirmPassword: 'Test@123456'
        });

      expect(res.statusCode).toBe(409);
      expect(res.body.success).toBe(false);
    });

    it('should validate password length', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: '123',  // Too short
          confirmPassword: '123'
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'Test@123456',
          confirmPassword: 'Test@123456'
        });
    });

    it('should login with correct credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Test@123456'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
    });

    it('should reject invalid password', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'WrongPassword'
        });

      expect(res.statusCode).toBe(401);
    });

    it('should reject nonexistent email', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'Test@123456'
        });

      expect(res.statusCode).toBe(401);
    });
  });
});
```

### API Tests

```javascript
// backend/tests/music.test.js
const request = require('supertest');
const app = require('../src/server');
const { Song, Artist, User } = require('../src/models');

describe('Music API', () => {
  let token;
  let artist;
  let song;

  beforeEach(async () => {
    await Song.deleteMany({});
    await Artist.deleteMany({});
    await User.deleteMany({});

    // Create test user and get token
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        email: 'test@example.com',
        password: 'Test@123456',
        confirmPassword: 'Test@123456'
      });

    token = res.body.token;

    // Create test artist
    artist = await Artist.create({
      name: 'Test Artist',
      bio: 'A test artist'
    });

    // Create test song
    song = await Song.create({
      title: 'Test Song',
      artist: artist._id,
      duration: 240,
      audioUrl: 'https://example.com/song.mp3',
      genre: 'Electronic'
    });
  });

  describe('GET /api/music', () => {
    it('should get all songs with pagination', async () => {
      const res = await request(app)
        .get('/api/music?page=1&limit=10');

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/music/search', () => {
    it('should search songs by title', async () => {
      const res = await request(app)
        .get('/api/music/search?q=Test');

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.songs.length).toBeGreaterThan(0);
    });
  });

  describe('POST /api/music', () => {
    it('should create a new song', async () => {
      const res = await request(app)
        .post('/api/music')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'New Song',
          artistId: artist._id.toString(),
          duration: 200,
          audioUrl: 'https://example.com/newsong.mp3',
          genre: 'Pop'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('New Song');
    });

    it('should require authentication', async () => {
      const res = await request(app)
        .post('/api/music')
        .send({
          title: 'New Song',
          artistId: artist._id.toString(),
          duration: 200,
          audioUrl: 'https://example.com/newsong.mp3'
        });

      expect(res.statusCode).toBe(401);
    });
  });
});
```

### Run Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- auth.test.js

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

---

## 🎨 Frontend Testing

### Component Tests with React Testing Library

```bash
# Install testing dependencies
cd frontend
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

### Component Test Example

```javascript
// frontend/__tests__/SongCard.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import SongCard from '../components/SongCard';

describe('SongCard Component', () => {
  const mockSong = {
    id: '1',
    title: 'Test Song',
    artist: { name: 'Test Artist' },
    duration: '4:00',
    coverImage: 'https://example.com/image.jpg'
  };

  const mockOnPlayClick = jest.fn();
  const mockOnLikeClick = jest.fn();

  it('should render song information', () => {
    render(
      <SongCard 
        song={mockSong}
        onPlayClick={mockOnPlayClick}
      />
    );

    expect(screen.getByText('Test Song')).toBeInTheDocument();
    expect(screen.getByText('Test Artist')).toBeInTheDocument();
  });

  it('should call onPlayClick when play button is clicked', () => {
    render(
      <SongCard 
        song={mockSong}
        onPlayClick={mockOnPlayClick}
      />
    );

    const playButton = screen.getByRole('button', { name: /play/i });
    fireEvent.click(playButton);

    expect(mockOnPlayClick).toHaveBeenCalledWith(mockSong);
  });

  it('should display duration', () => {
    render(
      <SongCard 
        song={mockSong}
        onPlayClick={mockOnPlayClick}
      />
    );

    expect(screen.getByText('4:00')).toBeInTheDocument();
  });

  it('should render cover image', () => {
    render(
      <SongCard 
        song={mockSong}
        onPlayClick={mockOnPlayClick}
      />
    );

    const image = screen.getByAltText('Test Song');
    expect(image).toHaveAttribute('src', mockSong.coverImage);
  });
});
```

### Context Testing

```javascript
// frontend/__tests__/authContext.test.js
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthProvider, useAuth } from '../context/authContext';

describe('AuthContext', () => {
  const TestComponent = () => {
    const { user, isAuthenticated, login } = useAuth();

    return (
      <div>
        {isAuthenticated ? (
          <p>Logged in as {user?.username}</p>
        ) : (
          <p>Not authenticated</p>
        )}
        <button onClick={() => login('test@example.com', 'password')}>
          Login
        </button>
      </div>
    );
  };

  it('should show not authenticated initially', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByText('Not authenticated')).toBeInTheDocument();
  });
});
```

### Integration Tests

```javascript
// frontend/__tests__/HomePage.integration.test.js
import { render, screen, waitFor } from '@testing-library/react';
import Home from '../pages/index';
import { AuthProvider } from '../context/authContext';

// Mock API calls
jest.mock('../services/api', () => ({
  musicAPI: {
    getAllSongs: jest.fn(() => Promise.resolve({
      data: {
        data: [
          {
            id: '1',
            title: 'Test Song',
            artist: { name: 'Test Artist' },
            duration: '4:00'
          }
        ]
      }
    })),
    getTrendingSongs: jest.fn(() => Promise.resolve({
      data: { data: [] }
    }))
  }
}));

describe('Home Page Integration', () => {
  it('should load and display songs', async () => {
    render(
      <AuthProvider>
        <Home />
      </AuthProvider>
    );

    // Wait for songs to load
    await waitFor(() => {
      expect(screen.getByText('Test Song')).toBeInTheDocument();
    });

    expect(screen.getByText('Test Artist')).toBeInTheDocument();
  });
});
```

---

## 📝 E2E Testing with Cypress

```bash
# Install Cypress
npm install --save-dev cypress

# Add script to package.json
"cypress": "cypress open"
```

### E2E Test Example

```javascript
// frontend/cypress/integration/music-app.spec.js
describe('SOMKNG Music App', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('should load homepage', () => {
    cy.contains('🎵 SOMKNG').should('be.visible');
  });

  it('should navigate to login page', () => {
    cy.contains('Sign in').click();
    cy.url().should('include', '/login');
  });

  it('should login successfully', () => {
    cy.visit('http://localhost:3000/login');
    cy.get('input[type="email"]').type('demo@somkng.com');
    cy.get('input[type="password"]').type('Demo@123456');
    cy.contains('Sign in').click();
    cy.url().should('eq', 'http://localhost:3000/');
  });

  it('should search for songs', () => {
    cy.visit('http://localhost:3000');
    cy.login('demo@somkng.com', 'Demo@123456');
    cy.get('input[placeholder*="Search"]').type('midnight');
    cy.get('button:contains("Search")').click();
    cy.contains('Songs').should('be.visible');
  });

  it('should play a song', () => {
    cy.login('demo@somkng.com', 'Demo@123456');
    cy.get('[data-testid="song-card"]').first().within(() => {
      cy.get('button[aria-label="Play"]').click();
    });
    cy.get('.player-container').should('be.visible');
  });

  it('should create a playlist', () => {
    cy.login('demo@somkng.com', 'Demo@123456');
    cy.visit('http://localhost:3000/playlists');
    cy.contains('New Playlist').click();
    cy.get('input[placeholder*="name"]').type('My Playlist');
    cy.contains('Create').click();
    cy.contains('My Playlist').should('be.visible');
  });
});

// Add custom command
Cypress.Commands.add('login', (email, password) => {
  cy.visit('http://localhost:3000/login');
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.contains('Sign in').click();
  cy.url().should('eq', 'http://localhost:3000/');
});
```

### Run Cypress Tests

```bash
# Open Cypress UI
npm run cypress

# Run headless
npx cypress run

# Run specific spec
npx cypress run --spec "cypress/integration/music-app.spec.js"
```

---

## 🐛 Debugging Tests

### Add Debug Statements

```javascript
import { screen, debug } from '@testing-library/react';

it('should render correctly', () => {
  render(<YourComponent />);
  
  // Print entire DOM
  debug();
  
  // Print specific element
  debug(screen.getByTestId('element'));
});
```

### Use screen Queries

```javascript
// Better queries for debugging
screen.logTestingPlaygroundURL();  // Get testing playground URL
screen.getByRole('button')  // Best practice
screen.getByLabelText()
screen.getByPlaceholderText()
screen.getByText()
screen.getByTestId()  // Last resort
```

---

## 📊 Test Coverage

```bash
# Generate coverage report
npm test -- --coverage

# Expected output:
# -------|----------|----------|----------|----------|
# File   | % Stmts  | % Branch | % Funcs  | % Lines  |
# -------|----------|----------|----------|----------|
# Total  | 85.5%    | 82.1%    | 87.3%    | 85.2%    |
```

**Coverage Goals**:
- Statements: 80%+
- Branches: 75%+
- Functions: 80%+
- Lines: 80%+

---

## ✅ Testing Checklist

### Backend Tests
- [ ] Authentication (register, login, token)
- [ ] Music CRUD operations
- [ ] Playlist management
- [ ] User library (like/unlike)
- [ ] Search functionality
- [ ] Pagination
- [ ] Error handling
- [ ] Authorization (protected routes)

### Frontend Tests
- [ ] Components render correctly
- [ ] User interactions work
- [ ] API calls are made
- [ ] State updates properly
- [ ] Forms validate
- [ ] Navigation works
- [ ] Responsive layout
- [ ] Error states

### E2E Tests
- [ ] Full login flow
- [ ] Browse and search
- [ ] Create playlist
- [ ] Add song to playlist
- [ ] Like/unlike song
- [ ] Player controls

---

## 🚀 CI/CD with GitHub Actions

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 16

      - name: Install backend dependencies
        run: cd backend && npm install

      - name: Run backend tests
        run: cd backend && npm test

      - name: Install frontend dependencies
        run: cd frontend && npm install

      - name: Run frontend tests
        run: cd frontend && npm test

      - name: Upload coverage
        uses: codecov/codecov-action@v2
```

---

**Happy testing!** 🧪✨
