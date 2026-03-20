// backend/src/services/transformService.js

/**
 * Data Transformation Service
 * Converts raw database records into consistent API response format
 */

class TransformService {
  /**
   * Transform user data for API response
   */
  static transformUser(user) {
    if (!user) return null;

    return {
      id: user._id?.toString() || user.id,
      username: user.username,
      email: user.email,
      profileImage: user.profileImage || null,
      bio: user.bio || '',
      likedSongsCount: user.likedSongs?.length || 0,
      followersCount: user.followers?.length || 0,
      followingCount: user.following?.length || 0,
      createdAt: user.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: user.updatedAt?.toISOString() || new Date().toISOString()
    };
  }

  /**
   * Transform artist data
   */
  static transformArtist(artist) {
    if (!artist) return null;

    return {
      id: artist._id?.toString() || artist.id,
      name: artist.name,
      bio: artist.bio || '',
      image: artist.image || null,
      followers: artist.followers || 0,
      createdAt: artist.createdAt?.toISOString() || new Date().toISOString()
    };
  }

  /**
   * Transform song data
   */
  static transformSong(song, includeDetails = true) {
    if (!song) return null;

    const duration = this.formatDuration(song.duration);

    const transformed = {
      id: song._id?.toString() || song.id,
      title: song.title,
      duration: duration, // Format: "4:30"
      durationMs: song.duration * 1000, // Duration in milliseconds
      explicit: song.explicit || false,
      popularity: song.popularity || 0,
      genre: song.genre || 'Unknown',
      streams: song.streams || 0,
      audioUrl: song.audioUrl,
      coverImage: song.coverImage || null
    };

    if (includeDetails) {
      transformed.artist = song.artist 
        ? this.transformArtist(song.artist)
        : null;
      transformed.album = song.album
        ? this.transformAlbum(song.album, false)
        : null;
      transformed.lyrics = song.lyrics || null;
      transformed.releaseDate = song.releaseDate?.toISOString() || null;
      transformed.createdAt = song.createdAt?.toISOString() || new Date().toISOString();
    }

    return transformed;
  }

  /**
   * Transform album data
   */
  static transformAlbum(album, includeSongs = true) {
    if (!album) return null;

    const transformed = {
      id: album._id?.toString() || album.id,
      title: album.title,
      artist: album.artist 
        ? this.transformArtist(album.artist)
        : null,
      coverImage: album.coverImage || null,
      genre: album.genre || 'Unknown',
      releaseDate: album.releaseDate?.toISOString() || null,
      songCount: album.songs?.length || 0,
      createdAt: album.createdAt?.toISOString() || new Date().toISOString()
    };

    if (includeSongs && album.songs && album.songs.length > 0) {
      transformed.songs = album.songs.map(song => 
        this.transformSong(song, false)
      );
    }

    return transformed;
  }

  /**
   * Transform playlist data
   */
  static transformPlaylist(playlist, includeSongs = true) {
    if (!playlist) return null;

    const transformed = {
      id: playlist._id?.toString() || playlist.id,
      name: playlist.name,
      description: playlist.description || '',
      coverImage: playlist.coverImage || null,
      owner: playlist.owner 
        ? this.transformUser(playlist.owner)
        : null,
      isPublic: playlist.isPublic || true,
      songCount: playlist.songs?.length || 0,
      followersCount: playlist.followers?.length || 0,
      createdAt: playlist.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: playlist.updatedAt?.toISOString() || new Date().toISOString()
    };

    if (includeSongs && playlist.songs && playlist.songs.length > 0) {
      transformed.songs = playlist.songs.map(song =>
        this.transformSong(song, true)
      );
    }

    return transformed;
  }

  /**
   * Format duration from seconds to MM:SS
   */
  static formatDuration(seconds) {
    if (!seconds || seconds < 0) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  /**
   * Transform authentication response
   */
  static transformAuthResponse(user, token) {
    return {
      success: true,
      user: this.transformUser(user),
      token: token,
      expiresIn: '7d'
    };
  }

  /**
   * Transform paginated response
   */
  static transformPaginatedResponse(data, page, limit, total) {
    return {
      success: true,
      data: data,
      pagination: {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        total: total,
        pages: Math.ceil(total / (parseInt(limit) || 10))
      }
    };
  }

  /**
   * Transform multiple songs (array)
   */
  static transformSongs(songs, includeDetails = true) {
    if (!Array.isArray(songs)) return [];
    return songs.map(song => this.transformSong(song, includeDetails));
  }

  /**
   * Transform multiple playlists (array)
   */
  static transformPlaylists(playlists, includeSongs = false) {
    if (!Array.isArray(playlists)) return [];
    return playlists.map(playlist => 
      this.transformPlaylist(playlist, includeSongs)
    );
  }

  /**
   * Transform search results with multiple entity types
   */
  static transformSearchResults(results) {
    return {
      success: true,
      artists: this.transformArtists(results.artists || []),
      albums: results.albums?.map(a => this.transformAlbum(a, false)) || [],
      songs: this.transformSongs(results.songs || []),
      playlists: this.transformPlaylists(results.playlists || [])
    };
  }

  /**
   * Transform multiple artists (array)
   */
  static transformArtists(artists) {
    if (!Array.isArray(artists)) return [];
    return artists.map(artist => this.transformArtist(artist));
  }

  /**
   * Create error response with consistent format
   */
  static transformErrorResponse(message, code = 'ERROR') {
    return {
      success: false,
      message: message,
      code: code
    };
  }
}

module.exports = TransformService;
