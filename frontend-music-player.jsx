// frontend/components/MusicPlayer.jsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePlayerStore } from '../stores/playerStore';
import { FiPlay, FiPause, FiSkipBack, FiSkipForward, FiVolume2, FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    togglePlayPause,
    setCurrentTime,
    setDuration,
    setVolume,
    nextSong,
    previousSong,
    toggleLikeSong,
    isSongLiked
  } = usePlayerStore();

  const [isDraggingProgress, setIsDraggingProgress] = useState(false);
  const [isDraggingVolume, setIsDraggingVolume] = useState(false);

  // Handle audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentSong && isPlaying) {
      audio.src = currentSong.audioUrl;
      audio.play().catch(err => console.error('Playback error:', err));
    } else {
      audio.pause();
    }
  }, [currentSong, isPlaying]);

  // Update audio metadata
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      if (!isDraggingProgress) {
        setCurrentTime(audio.currentTime);
      }
    };

    const handleEnded = () => {
      nextSong();
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [isDraggingProgress, setDuration, setCurrentTime, nextSong]);

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  if (!currentSong) {
    return (
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 border-t border-slate-700 p-6 text-center">
        <p className="text-slate-400">Select a song to start playing</p>
      </div>
    );
  }

  const isLiked = isSongLiked(currentSong.id);
  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <audio ref={audioRef} />
  );
};

export default MusicPlayer;

// Fallback component - will be completed with full UI
const MusicPlayerPlaceholder = () => (
  <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-900 to-slate-800 border-t border-slate-700 p-4 shadow-2xl">
    <div className="max-w-7xl mx-auto">
      {/* Placeholder content */}
      <div className="h-24 flex items-center justify-center text-slate-400">
        Music Player Component
      </div>
    </div>
  </div>
);
