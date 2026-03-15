const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({

  bookID: {
    type: Number,
    required: true,
    unique: true
  },

  title: {
    type: String,
    required: true
  },

  authors: String,

  average_rating: {
    type: Number,
    default: 0
  },

  isbn: String,

  isbn13: String,

  language_code: String,

  num_pages: Number,

  ratings_count: Number,

  text_reviews_count: Number,

  publication_date: String,

  publisher: String,

  ratings: {
    type: [Number],
    default: []
  }

});

module.exports = mongoose.model("Book", BookSchema);