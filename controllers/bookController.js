const Book = require("../models/Book");

exports.createBook = async (req, res) => {
  try {
    const { title, author } = req.body;
    const image = req.file ? req.file.filename : null;

    const book = new Book({ title, author, image });
    await book.save();

    res.json(book);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedBook);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ msg: "Book deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
