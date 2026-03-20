// backend/src/routes/playlists.js
const express = require('express');
const { Playlist, Song } = require('../models');
const TransformService = require('../services/transformService');

const router = express.Router();

/**
 * GET /api/playlists
 * Get user's playlists
 */
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const playlists = await Playlist.find({ owner: req.userId })
      .populate('owner')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Playlist.countDocuments({ owner: req.userId });

    const transformedPlaylists = TransformService.transformPlaylists(playlists, false);

    res.json(
      TransformService.transformPaginatedResponse(
        transformedPlaylists,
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
 * POST /api/playlists
 * Create new playlist
 */
router.post('/', async (req, res, next) => {
  try {
    const { name, description, isPublic } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Playlist name is required'
      });
    }

    const playlist = new Playlist({
      name: name.trim(),
      description: description || '',
      owner: req.userId,
      isPublic: isPublic !== undefined ? isPublic : true,
      songs: []
    });

    await playlist.save();
    await playlist.populate('owner');

    const transformedPlaylist = TransformService.transformPlaylist(playlist, false);

    res.status(201).json({
      success: true,
      message: 'Playlist created successfully',
      data: transformedPlaylist
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/playlists/:id
 * Get playlist details
 */
router.get('/:id', async (req, res, next) => {
  try {
    const playlist = await Playlist.findById(req.params.id)
      .populate('owner')
      .populate({
        path: 'songs',
        populate: {
          path: 'artist album'
        }
      });

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: 'Playlist not found'
      });
    }

    // Check if user has access (owner or public playlist)
    if (playlist.owner._id.toString() !== req.userId && !playlist.isPublic) {
      return res.status(403).json({
        success: false,
        message: 'You do not have access to this playlist'
      });
    }

    const transformedPlaylist = TransformService.transformPlaylist(playlist, true);

    res.json({
      success: true,
      data: transformedPlaylist
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/playlists/:id
 * Update playlist
 */
router.put('/:id', async (req, res, next) => {
  try {
    let playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: 'Playlist not found'
      });
    }

    // Check ownership
    if (playlist.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own playlists'
      });
    }

    const { name, description, isPublic } = req.body;

    if (name) playlist.name = name.trim();
    if (description !== undefined) playlist.description = description;
    if (isPublic !== undefined) playlist.isPublic = isPublic;

    playlist.updatedAt = new Date();
    await playlist.save();
    await playlist.populate('owner');

    const transformedPlaylist = TransformService.transformPlaylist(playlist, false);

    res.json({
      success: true,
      message: 'Playlist updated successfully',
      data: transformedPlaylist
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/playlists/:id
 * Delete playlist
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: 'Playlist not found'
      });
    }

    // Check ownership
    if (playlist.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own playlists'
      });
    }

    await Playlist.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Playlist deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/playlists/:id/songs
 * Add song to playlist
 */
router.post('/:id/songs', async (req, res, next) => {
  try {
    const { songId } = req.body;

    if (!songId) {
      return res.status(400).json({
        success: false,
        message: 'Song ID is required'
      });
    }

    let playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: 'Playlist not found'
      });
    }

    // Check ownership
    if (playlist.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only modify your own playlists'
      });
    }

    // Check if song exists
    const song = await Song.findById(songId);
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    // Check if song already in playlist
    if (playlist.songs.includes(songId)) {
      return res.status(409).json({
        success: false,
        message: 'Song already in playlist'
      });
    }

    playlist.songs.push(songId);
    playlist.updatedAt = new Date();
    await playlist.save();
    await playlist.populate({
      path: 'songs',
      populate: { path: 'artist album' }
    });
    await playlist.populate('owner');

    const transformedPlaylist = TransformService.transformPlaylist(playlist, true);

    res.json({
      success: true,
      message: 'Song added to playlist',
      data: transformedPlaylist
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/playlists/:id/songs/:songId
 * Remove song from playlist
 */
router.delete('/:id/songs/:songId', async (req, res, next) => {
  try {
    let playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: 'Playlist not found'
      });
    }

    // Check ownership
    if (playlist.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only modify your own playlists'
      });
    }

    // Remove song
    playlist.songs = playlist.songs.filter(id => id.toString() !== req.params.songId);
    playlist.updatedAt = new Date();
    await playlist.save();
    await playlist.populate({
      path: 'songs',
      populate: { path: 'artist album' }
    });
    await playlist.populate('owner');

    const transformedPlaylist = TransformService.transformPlaylist(playlist, true);

    res.json({
      success: true,
      message: 'Song removed from playlist',
      data: transformedPlaylist
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
