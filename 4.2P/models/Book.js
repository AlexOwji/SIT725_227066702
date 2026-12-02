
const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    title: String,
    author: String,
    genre: String,
    publicationYear: Number,
    image: String,
    description: String
});

const Book = mongoose.model('Book', BookSchema);

module.exports = Book;
