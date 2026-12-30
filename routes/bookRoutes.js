const express = require('express');
const books = require('../data/books');

const router = express.Router();

router.get('/', (req, res) => {
  if (req.query.author) {
    const authorText = req.query.author.toLowerCase();
    const filteredBooks = books.filter((book) =>
      book.author.toLowerCase().includes(authorText)
    );
    return res.json(filteredBooks);
  }

  res.json(books);
});

router.get('/:id', (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json(book);
});

module.exports = router;
