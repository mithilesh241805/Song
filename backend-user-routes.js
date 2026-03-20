// backend/src/routes/user.js
const express = require('express');
const { User, Song } = require('../models');
const TransformService = require('../services/transformService');

const router = express.Router();

/**
 * GET /api/user/profile
 * Get user profile
 */
router.get('/profile', async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
      .populate('likedSongs', null, null, { limit: 5 })
      .populate('followers', 'username email')
      .populate('following', 'username email');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const transformedUser = TransformService.transformUser(user);

    res.json({
      success: true,
      data: transformedUser
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/user/profile
 * Update user profile
 */
router.put('/profile', async (req, res, next) => {
  try {
    const { username, bio, profileImage } = req.body;

    let user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update allowed fields
    if (username) {
      const existingUser = await User.findOne({ username, _id: { $ne: req.userId } });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Username already in use',
          field: 'username'
        });
      }
      user.username = username.trim();
    }

    if (bio !== undefined) user.bio = bio;
    if (profileImage) user.profileImage = profileImage;

    user.updatedAt = new Date();
    await user.save();

    const transformedUser = TransformService.transformUser(user);

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: transformedUser
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/user/library
 * Get user's liked songs
 */
router.get('/library', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const user = await User.findById(req.userId)
      .select('likedSongs');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const total = user.likedSongs.length;
    const likedSongIds = user.likedSongs.slice(skip, skip + limit);

    const songs = await Song.find({ _id: { $in: likedSongIds } })
      .populate('artist')
      .populate('album');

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
 * POST /api/user/library/:songId
 * Add song to library (like)
 */
router.post('/library/:songId', async (req, res, next) => {
  try {
    const { songId } = req.params;

    // Check if song exists
    const song = await Song.findById(songId)
      .populate('artist')
      .populate('album');

    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Song not found'
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already liked
    if (user.likedSongs.includes(songId)) {
      return res.status(409).json({
        success: false,
        message: 'Song already in your library'
      });
    }

    // Add to library
    user.likedSongs.push(songId);
    await user.save();

    const transformedSong = TransformService.transformSong(song, false);

    res.json({
      success: true,
      message: 'Song added to library',
      data: transformedSong
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/user/library/:songId
 * Remove song from library (unlike)
 */
router.delete('/library/:songId', async (req, res, next) => {
  try {
    const { songId } = req.params;

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Remove from library
    user.likedSongs = user.likedSongs.filter(id => id.toString() !== songId);
    await user.save();

    res.json({
      success: true,
      message: 'Song removed from library'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/user/follow/:userId
 * Follow a user
 */
router.post('/follow/:userId', async (req, res, next) => {
  try {
    const { userId } = req.params;

    if (userId === req.userId) {
      return res.status(400).json({
        success: false,
        message: 'You cannot follow yourself'
      });
    }

    const userToFollow = await User.findById(userId);

    if (!userToFollow) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const currentUser = await User.findById(req.userId);

    // Check if already following
    if (currentUser.following.includes(userId)) {
      return res.status(409).json({
        success: false,
        message: 'Already following this user'
      });
    }

    // Add to following and follower
    currentUser.following.push(userId);
    userToFollow.followers.push(req.userId);

    await currentUser.save();
    await userToFollow.save();

    const transformedUser = TransformService.transformUser(userToFollow);

    res.json({
      success: true,
      message: 'User followed successfully',
      data: transformedUser
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/user/follow/:userId
 * Unfollow a user
 */
router.delete('/follow/:userId', async (req, res, next) => {
  try {
    const { userId } = req.params;

    const userToUnfollow = await User.findById(userId);

    if (!userToUnfollow) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const currentUser = await User.findById(req.userId);

    // Remove from following and followers
    currentUser.following = currentUser.following.filter(id => id.toString() !== userId);
    userToUnfollow.followers = userToUnfollow.followers.filter(id => id.toString() !== req.userId);

    await currentUser.save();
    await userToUnfollow.save();

    const transformedUser = TransformService.transformUser(userToUnfollow);

    res.json({
      success: true,
      message: 'User unfollowed successfully',
      data: transformedUser
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
