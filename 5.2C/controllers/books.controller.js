
const booksService = require('../services/books.service');

exports.getAllBooks = async (req, res) => {
    try {
        const books = await booksService.getAllBooks();

        res.status(200).json({
            statusCode: 200,
            data: books,
            message: 'Books retrieved successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve books'
        });
    }
};

exports.getBookById = async (req, res) => {
    try {
        const book = await booksService.getBookById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            statusCode: 200,
            data: book,
            message: 'Book retrieved successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve book'
        });
    }
};
