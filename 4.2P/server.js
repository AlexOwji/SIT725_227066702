
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Book = require('./models/Book');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// GET API - Retrieve books from MongoDB
app.get('/api/books', async (req, res) => {
    try {
        const books = await Book.find({});
        res.json(books);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve books'
        });
    }
});

// Connect to database and start the server
const startServer = async () => {
    try {
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/BookShelfDB'
        );

        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(
                `BookShelf running at http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error('MongoDB connection failed:', error);
        process.exitCode = 1;
    }
};

startServer();
