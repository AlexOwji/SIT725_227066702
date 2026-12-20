const express = require('express');
const app = express();

const books = [
    { id: 1, title: 'JavaScript Basics', price: 20 },
    { id: 2, title: 'Web Development', price: 35 }
];

app.get('/api/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    res.json(book);
});

module.exports = app;
