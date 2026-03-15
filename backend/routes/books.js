const express = require("express");
const router = express.Router();
const Book = require("../models/Book");


/* GET all books sorted alphabetically */
router.get("/", async (req, res) => {

  const books = await Book.find().sort({ title: 1 });

  res.json(books);

});


/* GET single book */
router.get("/:id", async (req, res) => {

  const book = await Book.findById(req.params.id);

  res.json(book);

});


/* ADD new book */

router.post("/", async (req, res) => {

  try {

    const book = new Book(req.body);

    await book.save();

    res.json(book);

  } catch (error) {

    res.status(400).json(error);

  }

});


/* DELETE book */

router.delete("/:id", async (req, res) => {

  await Book.findByIdAndDelete(req.params.id);

  res.json({ message: "Book deleted" });

});


/* RATE book */

router.post("/:id/rate", async (req, res) => {

  const rating = Number(req.body.rating);

  if (rating < 0 || rating > 5) {

    return res.status(400).send("Rating must be between 0 and 5");

  }

  const book = await Book.findById(req.params.id);

  book.ratings.push(rating);

  const avg =
    book.ratings.reduce((a,b)=>a+b,0) /
    book.ratings.length;

  book.average_rating = avg;

  await book.save();

  res.json(book);

});


module.exports = router;