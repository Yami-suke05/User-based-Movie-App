const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Movie title is required'],
      trim: true,
    },
    releaseYear: {
      type: Number,
      min: [1888, 'Release year cannot be earlier than 1888'],
      max: [new Date().getFullYear() + 5, 'Invalid release year'],
    },
    genre: {
      type: [String],
      default: [],
    },
    poster: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot exceed 5'],
      default: null, // Null while the movie is still on the watchlist
    },
    review: {
      type: String,
      maxlength: [1000, 'Review cannot exceed 1000 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: ['watched', 'watchlist'],
      default: 'watched',
    },
    isPublic: {
      type: Boolean,
      default: true, // Lets users keep private watchlists or share ratings with followers
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Movie', movieSchema);