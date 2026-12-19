import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie',
      required: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 10,
    },
    note: {
      type: String,
      maxlength: [1000, 'Review cannot exceed 1000 characters'],
      trim: true,
      default: '',
    },
    whyRecommend: {
      type: String,
      maxlength: [1000, "Cannot exceed 1000 characters"],
      trim : true,
      default : '',
    },
    tags:{
      type : [String],
      default: [], 
    },
    isRewatchable:{
      type : Boolean,
      default: false,
    },
    watchCount:{
      type: Number,
      default: 1,
      min:1,
    },
    lastWatchedAt: { 
      type: Date,
      default: Date.now, 
    },
  },
  {
    timestamps: true,
  }
);

// Prevent a user from submitting duplicate ratings for the same movie
reviewSchema.index({ user: 1, movie: 1 }, { unique: true });

const Review = mongoose.model('Review', reviewSchema);

export default Review;