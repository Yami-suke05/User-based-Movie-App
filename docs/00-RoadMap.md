Table users {
  id objectid [pk]
  username string [unique]
  email string [unique]
  password string
  isPublic boolean
  showTopList boolean
  createdAt date
}

Table movies {
  id objectid [pk]
  tmdbId number [unique]
  title string
  type string
  posterPath string
  genres string[]
  releaseYear number
}

Table ratings {
  id objectid [pk]
  user objectid [ref: > users.id]
  movie objectid [ref: > movies.id]
  rating number
  note string
  whyRecommend string
  tags string[]
  isRewatchable boolean
  watchCount number
  lastWatchedAt date
}