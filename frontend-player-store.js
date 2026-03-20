// frontend/stores/playerStore.js
import { create } from 'zustand';
import { musicAPI } from '../services/api';

export const usePlayerStore = create((set, get) => ({
  // State
  currentSong: null,
  playlist: [],
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 1,
  shuffle: false,
  repeat: 0, // 0: no repeat, 1: repeat all, 2: repeat one
  queue: [],
  currentIndex: 0,
  likedSongs: [],

  // Actions
  setSong: (song) => {
    set({ currentSong: song });
    // Record stream in backend
    if (song?.id) {
      musicAPI.recordStream(song.id).catch(err => console.error('Stream recording failed:', err));
    }
  },

  setPlaylist: (songs) => set({ playlist: songs, queue: songs }),

  play: () => set({ isPlaying: true }),

  pause: () => set({ isPlaying: false }),

  togglePlayPause: () => set((state) => ({ isPlaying: !state.isPlaying })),

  setCurrentTime: (time) => set({ currentTime: time }),

  setDuration: (duration) => set({ duration }),

  setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),

  toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),

  setRepeat: () => set((state) => ({ repeat: (state.repeat + 1) % 3 })),

  nextSong: () => set((state) => {
    const { queue, currentIndex, shuffle } = state;
    
    if (queue.length === 0) return {};

    let nextIndex;
    if (shuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = (currentIndex + 1) % queue.length;
    }

    return {
      currentIndex: nextIndex,
      currentSong: queue[nextIndex]
    };
  }),

  previousSong: () => set((state) => {
    const { queue, currentIndex } = state;
    
    if (queue.length === 0) return {};

    const prevIndex = currentIndex === 0 ? queue.length - 1 : currentIndex - 1;
    
    return {
      currentIndex: prevIndex,
      currentSong: queue[prevIndex]
    };
  }),

  toggleLikeSong: async (songId) => {
    const { likedSongs } = get();
    const isLiked = likedSongs.includes(songId);

    try {
      if (isLiked) {
        await musicAPI.unlikeSong(songId);
        set((state) => ({
          likedSongs: state.likedSongs.filter(id => id !== songId)
        }));
      } else {
        await musicAPI.addToLibrary(songId);
        set((state) => ({
          likedSongs: [...state.likedSongs, songId]
        }));
      }
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  },

  isSongLiked: (songId) => {
    return get().likedSongs.includes(songId);
  },

  addToQueue: (song) => set((state) => ({
    queue: [...state.queue, song]
  })),

  clearQueue: () => set({ queue: [], currentIndex: 0, currentSong: null }),

  removeFromQueue: (index) => set((state) => {
    const newQueue = state.queue.filter((_, i) => i !== index);
    return {
      queue: newQueue,
      currentIndex: Math.min(state.currentIndex, newQueue.length - 1)
    };
  })
}));
