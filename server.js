const express = require("express");
const mongoose = require("mongoose");
const Book = require("./models/Book");
const sampleBooks = require("./sampleBooks");

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

app.get("/seed", async (req, res) => {
  try {
    await Book.deleteMany({});
    const books = await Book.insertMany(sampleBooks);
    res.status(201).json({ message: "Sample books added", count: books.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/books", async (req, res) => {
  try {
    const search = req.query.search;
    const category = req.query.category;
    const maxPrice = req.query.maxPrice;
    let page = Number(req.query.page) || 1;
    let limit = Number(req.query.limit) || 5;

    if (page < 1) page = 1;
    if (limit < 1) limit = 5;

    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } }
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (maxPrice) {
      filter.price = { $lte: Number(maxPrice) };
    }

    const totalRecords = await Book.countDocuments(filter);
    const totalPages = Math.ceil(totalRecords / limit);

    const books = await Book.find(filter)
      .sort({ title: 1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ page, limit, totalRecords, totalPages, books });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
