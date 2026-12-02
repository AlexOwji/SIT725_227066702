
const mongoose = require('mongoose');
const Book = require('./models/Book');

const books = [
    {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        genre: 'Software Engineering',
        publicationYear: 2008,
        image: '/images/book-1.svg',
        description: 'A book about writing readable and maintainable software.'
    },
    {
        title: 'The Pragmatic Programmer',
        author: 'Andrew Hunt and David Thomas',
        genre: 'Programming',
        publicationYear: 1999,
        image: '/images/book-2.svg',
        description: 'Practical techniques for becoming a better software developer.'
    },
    {
        title: 'Designing Data-Intensive Applications',
        author: 'Martin Kleppmann',
        genre: 'Database Systems',
        publicationYear: 2017,
        image: '/images/book-3.svg',
        description: 'An introduction to reliable and scalable data systems.'
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/BookShelfDB'
        );

        const count = await Book.countDocuments();

        if (count === 0) {
            await Book.insertMany(books);
            console.log('Three books inserted successfully.');
        } else {
            console.log('Database already contains books.');
        }
    } catch (error) {
        console.error('Database error:', error);
    } finally {
        await mongoose.disconnect();
    }
};

seedDatabase();
