// backend/src/routes/music.js
const express = require('express');
const { Song, Artist, Album } = require('../models');
const TransformService = require('../services/transformService');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/music
 * Get all songs with pagination
 */
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const songs = await Song.find()
      .populate('artist')
      .populate('album')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Song.countDocuments();

    const transformedSongs = TransformService.transformSongs(songs, false);

    res.json(
      TransformService.transformPaginatedResponse(
        transformedSongs,
        page,
        limit,
        total
      )
    );
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/music/trending
 * Get trending songs
 */
router.get('/trending', async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 20;

    const songs = await Song.find()
      .populate('artist')
      .populate('album')
      .sort({ popularity: -1, streams: -1 })
      .limit(limit);

    const transformedSongs = TransformService.transformSongs(songs, false);

    res.json({
      success: true,
      data: transformedSongs
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/music/search
 * Search songs by title, artist, or album
 */
router.get('/search', async (req, res, next) => {
  try {
    const { q, type } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query (q) is required'
      });
    }

    const searchRegex = { $regex: q, $options: 'i' };
    const results = {};

    // Search songs
    if (!type || type === 'songs') {
      const songs = await Song.find({
        $or: [
          { title: searchRegex },
          { genre: searchRegex }
        ]
      })
        .populate('artist')
        .populate('album')
        .limit(10);

      results.songs = TransformService.transformSongs(songs, false);
    }

    // Search artists
    if (!type || type === 'artists') {
      const artists = await Artist.find({
        name: searchRegex
      }).limit(10);

      results.artists = TransformService.transformArtists(artists);
    }

    // Search albums
    if (!type || type === 'albums') {
      const albums = await Album.find({
        title: searchRegex
      })
        .populate('artist')
        .limit(10);

      results.albums = albums.map(a => 
        TransformService.transformAlbum(a, false)
      );
    }

    res.json(TransformService.transformSearchResults(results));
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/music/:id
 * Get song details
 */
router.get('/:id', async (req, res, next) => {
  try {
    const song = await Song.findById(req.params.id)
      .populate('artist')
      .populate('album');

    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    const transformedSong = TransformService.transformSong(song, true);

    res.json({
      success: true,
      data: transformedSong
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/music
 * Create new song (requires authentication)
 */
router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const { title, artistId, albumId, duration, genre, audioUrl, coverImage, explicit } = req.body;

    // Validation
    if (!title || !artistId || !duration || !audioUrl) {
      return res.status(400).json({
        success: false,
        message: 'Title, artistId, duration, and audioUrl are required'
      });
    }

    // Check if artist exists
    const artist = await Artist.findById(artistId);
    if (!artist) {
      return res.status(404).json({
        success: false,
        message: 'Artist not found'
      });
    }

    const song = new Song({
      title: title.trim(),
      artist: artistId,
      album: albumId || null,
      duration: parseInt(duration),
      genre: genre || 'Unknown',
      audioUrl,
      coverImage: coverImage || null,
      explicit: explicit || false
    });

    await song.save();
    await song.populate('artist album');

    const transformedSong = TransformService.transformSong(song, true);

    res.status(201).json({
      success: true,
      message: 'Song created successfully',
      data: transformedSong
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/music/:id
 * Update song (requires authentication)
 */
router.put('/:id', authMiddleware, async (req, res, next) => {
  try {
    const { title, genre, explicit, popularity } = req.body;

    let song = await Song.findById(req.params.id);

    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    // Update fields
    if (title) song.title = title.trim();
    if (genre) song.genre = genre;
    if (typeof explicit === 'boolean') song.explicit = explicit;
    if (popularity !== undefined) song.popularity = Math.max(0, Math.min(100, popularity));

    song.updatedAt = new Date();
    await song.save();
    await song.populate('artist album');

    const transformedSong = TransformService.transformSong(song, true);

    res.json({
      success: true,
      message: 'Song updated successfully',
      data: transformedSong
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/music/:id
 * Delete song (requires authentication)
 */
router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);

    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    res.json({
      success: true,
      message: 'Song deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/music/:id/stream
 * Increment stream count
 */
router.post('/:id/stream', async (req, res, next) => {
  try {
    const song = await Song.findByIdAndUpdate(
      req.params.id,
      { $inc: { streams: 1 } },
      { new: true }
    ).populate('artist album');

    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    const transformedSong = TransformService.transformSong(song, false);

    res.json({
      success: true,
      message: 'Stream recorded',
      data: transformedSong
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
