# 🧪 SOMKNG API Testing Guide

Complete curl commands to test all API endpoints locally and in production.

**Base URL**: `http://localhost:5000/api` (local) or `https://your-heroku-url.com/api` (production)

---

## 🔐 Authentication Endpoints

### 1. Register New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test@123456",
    "confirmPassword": "Test@123456"
  }'
```

**Expected Response**:
```json
{
  "success": true,
  "user": {
    "id": "123abc",
    "username": "testuser",
    "email": "test@example.com"
  },
  "token": "eyJhbGc...",
  "expiresIn": "7d"
}
```

### 2. Login User

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@somkng.com",
    "password": "Demo@123456"
  }'
```

Save the returned token for authenticated requests:
```bash
TOKEN="eyJhbGc..."
```

### 3. Refresh Token

```bash
curl -X POST http://localhost:5000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "token": "eyJhbGc..."
  }'
```

### 4. Verify Token

```bash
curl -X POST http://localhost:5000/api/auth/verify \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🎵 Music Endpoints

### 1. Get All Songs

```bash
curl http://localhost:5000/api/music?page=1&limit=10
```

### 2. Get Trending Songs

```bash
curl http://localhost:5000/api/music/trending?limit=20
```

### 3. Search Songs

```bash
curl "http://localhost:5000/api/music/search?q=midnight&type=songs"
```

**Parameters**:
- `q`: Search query (required)
- `type`: `songs`, `artists`, `albums` (optional)

### 4. Get Single Song

```bash
curl http://localhost:5000/api/music/SONG_ID
```

### 5. Record Stream (Increment Play Count)

```bash
curl -X POST http://localhost:5000/api/music/SONG_ID/stream
```

### 6. Create Song (Admin)

```bash
curl -X POST http://localhost:5000/api/music \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Song",
    "artistId": "artist_123",
    "albumId": "album_123",
    "duration": 240,
    "genre": "Electronic",
    "audioUrl": "https://example.com/song.mp3",
    "explicit": false
  }'
```

### 7. Update Song

```bash
curl -X PUT http://localhost:5000/api/music/SONG_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "genre": "Pop",
    "popularity": 85
  }'
```

### 8. Delete Song

```bash
curl -X DELETE http://localhost:5000/api/music/SONG_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📋 Playlist Endpoints

### 1. Get User Playlists

```bash
curl http://localhost:5000/api/playlists \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 2. Create Playlist

```bash
curl -X POST http://localhost:5000/api/playlists \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Chill Mix",
    "description": "Relaxing songs for work",
    "isPublic": true
  }'
```

### 3. Get Playlist Details

```bash
curl http://localhost:5000/api/playlists/PLAYLIST_ID \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Update Playlist

```bash
curl -X PUT http://localhost:5000/api/playlists/PLAYLIST_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Playlist Name",
    "description": "New description",
    "isPublic": false
  }'
```

### 5. Delete Playlist

```bash
curl -X DELETE http://localhost:5000/api/playlists/PLAYLIST_ID \
  -H "Authorization: Bearer $TOKEN"
```

### 6. Add Song to Playlist

```bash
curl -X POST http://localhost:5000/api/playlists/PLAYLIST_ID/songs \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "songId": "SONG_ID"
  }'
```

### 7. Remove Song from Playlist

```bash
curl -X DELETE http://localhost:5000/api/playlists/PLAYLIST_ID/songs/SONG_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

## 👤 User Endpoints

### 1. Get User Profile

```bash
curl http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer $TOKEN"
```

### 2. Update User Profile

```bash
curl -X PUT http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "newusername",
    "bio": "Music lover ❤️",
    "profileImage": "https://example.com/image.jpg"
  }'
```

### 3. Get User Library (Liked Songs)

```bash
curl http://localhost:5000/api/user/library?page=1&limit=10 \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Like Song

```bash
curl -X POST http://localhost:5000/api/user/library/SONG_ID \
  -H "Authorization: Bearer $TOKEN"
```

### 5. Unlike Song

```bash
curl -X DELETE http://localhost:5000/api/user/library/SONG_ID \
  -H "Authorization: Bearer $TOKEN"
```

### 6. Follow User

```bash
curl -X POST http://localhost:5000/api/user/follow/USER_ID \
  -H "Authorization: Bearer $TOKEN"
```

### 7. Unfollow User

```bash
curl -X DELETE http://localhost:5000/api/user/follow/USER_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📝 Testing Workflow

### 1. Setup Variables

```bash
# Local testing
API="http://localhost:5000/api"

# Or production
API="https://somkng-api-xxxxx.herokuapp.com/api"

# Login and save token
TOKEN=$(curl -s -X POST $API/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@somkng.com",
    "password": "Demo@123456"
  }' | jq -r '.token')

echo $TOKEN  # Verify token is saved
```

### 2. Test Authenticated Request

```bash
curl $API/user/profile \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Full Test Sequence

```bash
#!/bin/bash

API="http://localhost:5000/api"

# 1. Login
echo "🔐 Logging in..."
TOKEN=$(curl -s -X POST $API/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@somkng.com",
    "password": "Demo@123456"
  }' | jq -r '.token')

echo "✓ Token: ${TOKEN:0:20}..."

# 2. Get profile
echo -e "\n👤 Getting profile..."
curl -s $API/user/profile \
  -H "Authorization: Bearer $TOKEN" | jq .

# 3. Get songs
echo -e "\n🎵 Getting songs..."
curl -s "$API/music?limit=3" | jq '.data[] | {title, artist}'

# 4. Search songs
echo -e "\n🔍 Searching..."
curl -s "$API/music/search?q=midnight" | jq '.songs[] | {title, artist}'

# 5. Create playlist
echo -e "\n📋 Creating playlist..."
PLAYLIST=$(curl -s -X POST $API/playlists \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Playlist",
    "description": "Testing API"
  }' | jq -r '.data.id')

echo "✓ Created: $PLAYLIST"

# 6. Get playlists
echo -e "\n📋 Getting playlists..."
curl -s $API/playlists \
  -H "Authorization: Bearer $TOKEN" | jq '.data[] | {name, songCount}'
```

Save as `test-api.sh` and run:
```bash
chmod +x test-api.sh
./test-api.sh
```

---

## 🧪 Postman Testing

### Import Collection

1. Install [Postman](https://www.postman.com/downloads/)
2. Create new collection: "SOMKNG API"
3. Create requests for each endpoint
4. Use environment variables:

```
{{base_url}} = http://localhost:5000/api
{{token}} = Your JWT token
```

### Postman Collection JSON

```json
{
  "info": {
    "name": "SOMKNG API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/auth/login",
            "body": {
              "mode": "raw",
              "raw": "{\"email\":\"demo@somkng.com\",\"password\":\"Demo@123456\"}"
            }
          }
        }
      ]
    },
    {
      "name": "Music",
      "item": [
        {
          "name": "Get All Songs",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/music?page=1&limit=10"
          }
        }
      ]
    }
  ]
}
```

---

## 🐛 Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| `401 Unauthorized` | No token or invalid token | Make sure to include Authorization header |
| `403 Forbidden` | Not enough permissions | Only owners can modify playlists |
| `404 Not Found` | Resource doesn't exist | Check ID is correct |
| `CORS error` | Wrong origin | Check CORS_ORIGIN in backend .env |
| `Cannot GET /api/music` | API not running | Start backend: `npm run dev` |

---

## ✅ Health Check

Test if API is running:

```bash
curl http://localhost:5000/api/health
```

**Expected Response**:
```json
{
  "status": "OK",
  "message": "SOMKNG API is running",
  "timestamp": "2025-03-20T10:00:00.000Z",
  "uptime": 3600.5
}
```

---

## 📊 Example: Complete Playlist Creation & Management

```bash
#!/bin/bash

API="http://localhost:5000/api"

# Login
TOKEN=$(curl -s -X POST $API/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@somkng.com","password":"Demo@123456"}' \
  | jq -r '.token')

# Create playlist
PLAYLIST=$(curl -s -X POST $API/playlists \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Workout Mix","description":"High energy songs"}' \
  | jq -r '.data.id')

# Get first song ID
SONG=$(curl -s "$API/music?limit=1" | jq -r '.data[0].id')

# Add song to playlist
curl -s -X POST $API/playlists/$PLAYLIST/songs \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"songId\":\"$SONG\"}"

# View playlist
curl -s $API/playlists/$PLAYLIST \
  -H "Authorization: Bearer $TOKEN" | jq .

# Update playlist
curl -s -X PUT $API/playlists/$PLAYLIST \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Gym Hits","isPublic":true}'

# Like a song
curl -s -X POST $API/user/library/$SONG \
  -H "Authorization: Bearer $TOKEN"

# Get liked songs
curl -s $API/user/library \
  -H "Authorization: Bearer $TOKEN" | jq '.data | length'

echo "✅ All tests completed!"
```

---

## 🎯 Next: API Testing Tools

- **Postman**: GUI-based API testing
- **Insomnia**: REST client alternative
- **Thunder Client**: VS Code extension
- **REST Client**: VS Code extension
- **curl**: Command line (this guide)

---

**Happy testing!** 🚀
