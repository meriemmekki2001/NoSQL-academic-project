const fs = require("fs");
const csv = require("csv-parser");
const mongoose = require("mongoose");
const Book = require("./models/Book");

mongoose.connect("mongodb://localhost:27017/booksdb");

function toNumber(value) {
  const n = Number(value);
  return isNaN(n) ? 0 : n;
}

const books = [];

fs.createReadStream("../books.csv")
.pipe(csv())
.on("data", (row) => {

  books.push({

    bookID: toNumber(row.bookID),
    title: row.title,
    authors: row.authors,

    average_rating: toNumber(row.average_rating),

    isbn: row.isbn,
    isbn13: row.isbn13,
    language_code: row.language_code,

    num_pages: toNumber(row.num_pages),
    ratings_count: toNumber(row.ratings_count),
    text_reviews_count: toNumber(row.text_reviews_count),

    publication_date: row.publication_date,
    publisher: row.publisher,

    ratings: []

  });

})
.on("end", async () => {

  try {

    await Book.insertMany(books);

    console.log("Books imported successfully:", books.length);

  } catch (err) {

    console.error(err);

  }

  mongoose.disconnect();

});