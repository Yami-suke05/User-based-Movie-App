import Movie from '../models/movies.model.js';

export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMovie = async (req, res) => {
  try {
    const { title, releaseYear, genre, poster, rating, review, status, isPublic } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Movie title is required' });
    }

    const movie = await Movie.create({
      user: req.user._id,
      title,
      releaseYear,
      genre,
      poster,
      rating,
      review,
      status,
      isPublic,
    });

    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    if (movie.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update this entry' });
    }

    const updatedMovie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(updatedMovie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    if (movie.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this entry' });
    }

    await movie.deleteOne();
    res.status(200).json({ message: 'Movie removed', id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
  export const getPublicMovies = async (req, res) => {
    try {
      const { search, genre } = req.query;
      const filter = { isPublic: true };

      if (search) {
        filter.title = { $regex: search, $options: 'i' };
      }

      if (genre) {
        filter.genre = genre;
      }

      const movies = await Movie.find(filter)
        .populate('user', 'username avatar')
        .sort({ createdAt: -1 })
        .limit(50);

      res.status(200).json(movies);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };