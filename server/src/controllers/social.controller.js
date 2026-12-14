import User from '../models/Users.model.js';
import Movie from '../models/movies.model.js';

// POST /api/social/follow/:id
export const toggleFollowUser = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    if (targetUserId === currentUserId.toString()) {
      return res.status(400).json({ message: 'You cannot follow yourself' });
    }

    const targetUser = await User.findById(targetUserId);
    const currentUser = await User.findById(currentUserId);

    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isFollowing = currentUser.following.includes(targetUserId);

    if (isFollowing) {
      currentUser.following.pull(targetUserId);
      targetUser.followers.pull(currentUserId);
    } else {
      currentUser.following.push(targetUserId);
      targetUser.followers.push(currentUserId);
    }

    await currentUser.save();
    await targetUser.save();

    res.status(200).json({
      following: !isFollowing,
      followersCount: targetUser.followers.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/social/feed
export const getFollowingFeed = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);

    const feedMovies = await Movie.find({
      user: { $in: currentUser.following },
      isPublic: true,
    })
      .populate('user', 'username avatar')
      .sort({ createdAt: -1 })
      .limit(30);

    res.status(200).json(feedMovies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/social/random
export const getRandomMovieSuggestion = async (req, res) => {
  try {
    const [randomMovie] = await Movie.aggregate([
      { $match: { isPublic: true, rating: { $gte: 4 } } },
      { $sample: { size: 1 } },
    ]);

    if (!randomMovie) {
      return res.status(404).json({ message: 'No highly rated public movies found yet' });
    }

    res.status(200).json(randomMovie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};