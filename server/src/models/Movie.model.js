import mongoose from "mongoose";


const movieSchema = new mongoose.Schema(
  {
    tmdbId: {
      type: Number,
      required: [true, 'TMDB id is required'],
      unique: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['movie', 'series'],
      required: true,
    },
    posterPath: {
      type: String,
      default: null,
    },
    genres: {
      type: [String],
      default: [],
    },
    releaseYear: {
      type: Number,
    },
  },
  { timestamps: true }
);

// Fast title lookups for search later
movieSchema.index({ title: 1 });

const Movie = mongoose.model('Movie', movieSchema );
export default Movie;