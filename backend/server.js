const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const bookRoutes = require("./routes/books");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/booksdb")
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error(err));

app.use("/books", bookRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});