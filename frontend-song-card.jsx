// frontend/components/SongCard.jsx
'use client';

import React from 'react';
import { FiPlay, FiHeart, FiMoreHorizontal } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { usePlayerStore } from '../stores/playerStore';

const SongCard = ({ song, variant = 'grid', onPlayClick, onLikeClick }) => {
  const { toggleLikeSong, isSongLiked } = usePlayerStore();
  const isLiked = isSongLiked(song.id);

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLikeSong(song.id);
    if (onLikeClick) onLikeClick(song.id);
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    if (onPlayClick) onPlayClick(song);
  };

  if (variant === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="group flex items-center gap-4 p-3 rounded-lg hover:bg-slate-700/50 transition cursor-pointer"
      >
        <img 
          src={song.coverImage || '/default-cover.png'} 
          alt={song.title}
          className="w-12 h-12 rounded object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate">{song.title}</h3>
          <p className="text-sm text-slate-400 truncate">
            {song.artist?.name || 'Unknown Artist'}
          </p>
        </div>
        <span className="text-sm text-slate-400">{song.duration}</span>
        <button
          onClick={handleLike}
          className={`p-2 rounded-full transition ${
            isLiked ? 'text-green-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <FiHeart fill={isLiked ? 'currentColor' : 'none'} size={18} />
        </button>
        <button
          onClick={handlePlay}
          className="p-2 rounded-full opacity-0 group-hover:opacity-100 transition bg-green-500 text-white hover:bg-green-600"
        >
          <FiPlay size={18} fill="currentColor" />
        </button>
      </motion.div>
    );
  }

  // Grid variant
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <div className="bg-slate-700/40 rounded-lg overflow-hidden hover:bg-slate-700/60 transition">
        {/* Cover Image */}
        <div className="relative aspect-square overflow-hidden bg-slate-800">
          <img 
            src={song.coverImage || '/default-cover.png'} 
            alt={song.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePlay}
              className="opacity-0 group-hover:opacity-100 transition bg-green-500 text-white rounded-full p-4 hover:bg-green-600 shadow-lg"
            >
              <FiPlay size={24} fill="currentColor" />
            </motion.button>
          </div>

          {/* Like Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLike}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition hover:bg-black/70"
          >
            <FiHeart 
              size={18} 
              className={isLiked ? 'text-green-400' : 'text-white'}
              fill={isLiked ? 'currentColor' : 'none'}
            />
          </motion.button>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-semibold text-white truncate">{song.title}</h3>
          <p className="text-sm text-slate-400 truncate">
            {song.artist?.name || 'Unknown Artist'}
          </p>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span>{song.duration}</span>
            <span className="flex items-center gap-1">
              ♥ {song.streams || 0}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SongCard;
