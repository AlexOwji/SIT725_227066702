
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Our book collection
const books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    description: "A book about writing readable and maintainable software.",
    image: "/images/book-1.svg"
  },
  {
    id: 2,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt and David Thomas",
    description: "Practical techniques for becoming a better software developer.",
    image: "/images/book-2.svg"
  },
  {
    id: 3,
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    description: "An introduction to reliable and scalable data systems.",
    image: "/images/book-3.svg"
  }
];

// Serve the frontend files
app.use(express.static(path.join(__dirname, "public")));

// GET REST API endpoint
app.get("/api/books", (req, res) => {
  res.json(books);
});

// Start the server
app.listen(PORT, () => {
  console.log(`BookShelf running at http://localhost:${PORT}`);
});
