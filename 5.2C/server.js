
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const booksRoutes = require('./routes/books.routes');

const app = express();
const PORT = 3000;

const mongoURI = 'mongodb://localhost:27017/sit725_books_52c';

app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/books', booksRoutes);

async function startServer() {
    try {
        await mongoose.connect(mongoURI);

        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Database connection failed:', error);
    }
}

startServer();
