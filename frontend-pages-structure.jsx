// frontend/pages/_app.js
import React from 'react';
import { AuthProvider } from '../context/authContext';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}

export default MyApp;

// ============================================

// frontend/pages/_document.js
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="SOMKNG - Full-stack music streaming application" />
        <meta name="theme-color" content="#1e293b" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body className="bg-slate-950 text-white">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

// ============================================

// frontend/pages/index.js - Homepage
import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useAuth } from '../context/authContext';
import { musicAPI } from '../services/api';
import { usePlayerStore } from '../stores/playerStore';
import SongCard from '../components/SongCard';

export default function Home() {
  const { isAuthenticated, user, loading } = useAuth();
  const [songs, setSongs] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const { setSong, play } = usePlayerStore();

  useEffect(() => {
    fetchData();
  }, [isAuthenticated]);

  const fetchData = async () => {
    if (!isAuthenticated) return;

    try {
      const [songsRes, trendingRes] = await Promise.all([
        musicAPI.getAllSongs(1, 10),
        musicAPI.getTrendingSongs(10)
      ]);

      setSongs(songsRes.data.data || []);
      setTrending(trendingRes.data.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoadingData(false);
    }
  };

  const handlePlaySong = (song) => {
    setSong(song);
    play();
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <NotAuthenticatedPage />;
  }

  return (
    <>
      <Head>
        <title>SOMKNG - Music Streaming</title>
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold">🎵 SOMKNG</h1>
            <p className="text-slate-400 text-sm">Welcome, {user?.username || 'User'}!</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Trending Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">🔥 Trending Now</h2>
            {loadingData ? (
              <LoadingSpinner />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {trending.map(song => (
                  <SongCard
                    key={song.id}
                    song={song}
                    variant="grid"
                    onPlayClick={handlePlaySong}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Recent Songs Section */}
          <section>
            <h2 className="text-2xl font-bold mb-6">📚 Recent Songs</h2>
            {loadingData ? (
              <LoadingSpinner />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {songs.map(song => (
                  <SongCard
                    key={song.id}
                    song={song}
                    variant="grid"
                    onPlayClick={handlePlaySong}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
    </div>
  );
}

function NotAuthenticatedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 to-slate-900">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">🎵 SOMKNG</h1>
        <p className="text-slate-400 mb-8">Please login to access the music library</p>
        <a
          href="/login"
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Go to Login
        </a>
      </div>
    </div>
  );
}

// ============================================

// frontend/pages/login.js - Login Page
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/authContext';
import Head from 'next/head';

export default function Login() {
  const router = useRouter();
  const { login, error } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setLocalError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      router.push('/');
    } catch (err) {
      setLocalError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Login - SOMKNG</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
          <h1 className="text-3xl font-bold text-center mb-2">🎵 SOMKNG</h1>
          <p className="text-slate-400 text-center mb-8">Sign in to your account</p>

          {(error || localError) && (
            <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6">
              {error || localError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="demo@somkng.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-slate-600 text-white font-semibold py-2 rounded-lg transition duration-200"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 text-center text-slate-400">
            <p className="mb-4">Test Credentials:</p>
            <p className="text-sm">Email: demo@somkng.com</p>
            <p className="text-sm">Password: Demo@123456</p>
          </div>

          <hr className="border-slate-700 my-6" />

          <p className="text-center text-slate-400">
            Don't have an account?{' '}
            <a href="/register" className="text-green-500 hover:text-green-400">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

// ============================================

// frontend/pages/register.js - Register Page
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/authContext';
import Head from 'next/head';

export default function Register() {
  const router = useRouter();
  const { register, error } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setLocalError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await register(
        formData.username,
        formData.email,
        formData.password,
        formData.confirmPassword
      );
      router.push('/');
    } catch (err) {
      setLocalError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Register - SOMKNG</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
          <h1 className="text-3xl font-bold text-center mb-2">🎵 SOMKNG</h1>
          <p className="text-slate-400 text-center mb-8">Create your account</p>

          {(error || localError) && (
            <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6">
              {error || localError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="musiclover"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-slate-600 text-white font-semibold py-2 rounded-lg transition duration-200"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <hr className="border-slate-700 my-6" />

          <p className="text-center text-slate-400">
            Already have an account?{' '}
            <a href="/login" className="text-green-500 hover:text-green-400">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

// ============================================

// frontend/pages/search.js - Search Page
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { musicAPI } from '../services/api';
import SongCard from '../components/SongCard';
import Head from 'next/head';

export default function Search() {
  const router = useRouter();
  const { q } = router.query;
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (q) {
      searchSongs(q);
    }
  }, [q]);

  const searchSongs = async (query) => {
    setLoading(true);
    try {
      const response = await musicAPI.searchSongs(query);
      setResults(response.data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <>
      <Head>
        <title>Search - SOMKNG</title>
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
        {/* Search Bar */}
        <div className="sticky top-0 z-10 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                name="search"
                defaultValue={q}
                placeholder="Search songs, artists, albums..."
                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
            </div>
          ) : results ? (
            <>
              {/* Songs Results */}
              {results.songs && results.songs.length > 0 && (
                <section className="mb-12">
                  <h2 className="text-2xl font-bold mb-6">Songs</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {results.songs.map(song => (
                      <SongCard key={song.id} song={song} variant="grid" />
                    ))}
                  </div>
                </section>
              )}

              {/* Artists Results */}
              {results.artists && results.artists.length > 0 && (
                <section className="mb-12">
                  <h2 className="text-2xl font-bold mb-6">Artists</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {results.artists.map(artist => (
                      <div
                        key={artist.id}
                        className="bg-slate-700/40 rounded-lg p-4 text-center hover:bg-slate-700/60 transition"
                      >
                        <p className="font-semibold">{artist.name}</p>
                        <p className="text-sm text-slate-400">{artist.followers} followers</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {!results.songs?.length && !results.artists?.length && (
                <div className="text-center text-slate-400 py-12">
                  <p>No results found for "{q}"</p>
                </div>
              )}
            </>
          ) : (
            <div className="text-center text-slate-400 py-12">
              <p>Start typing to search for songs</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ============================================

// frontend/pages/playlists.js - Playlists Page
import React, { useEffect, useState } from 'react';
import { playlistAPI } from '../services/api';
import Head from 'next/head';

export default function Playlists() {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newPlaylist, setNewPlaylist] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    try {
      const response = await playlistAPI.getAllPlaylists();
      setPlaylists(response.data.data);
    } catch (error) {
      console.error('Error fetching playlists:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    try {
      await playlistAPI.createPlaylist(newPlaylist);
      setNewPlaylist({ name: '', description: '' });
      setShowCreate(false);
      fetchPlaylists();
    } catch (error) {
      console.error('Error creating playlist:', error);
    }
  };

  return (
    <>
      <Head>
        <title>Playlists - SOMKNG</title>
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">📋 My Playlists</h1>
            <button
              onClick={() => setShowCreate(!showCreate)}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              + New Playlist
            </button>
          </div>

          {showCreate && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-8">
              <form onSubmit={handleCreatePlaylist} className="space-y-4">
                <input
                  type="text"
                  placeholder="Playlist name"
                  value={newPlaylist.name}
                  onChange={(e) => setNewPlaylist({ ...newPlaylist, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={newPlaylist.description}
                  onChange={(e) => setNewPlaylist({ ...newPlaylist, description: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white h-24"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreate(false)}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {playlists.map(playlist => (
                <div
                  key={playlist.id}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:bg-slate-800 transition cursor-pointer"
                >
                  <p className="font-semibold text-lg mb-1">{playlist.name}</p>
                  <p className="text-sm text-slate-400 mb-4">{playlist.description}</p>
                  <p className="text-xs text-slate-500">{playlist.songCount} songs</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
