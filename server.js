const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Sample book data
const books = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    year: 1960,
    price: 12.99,
    description: "A classic novel depicting racial injustice in the American South.",
    cover: "https://via.placeholder.com/150x200?text=To+Kill+a+Mockingbird"
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    year: 1949,
    price: 14.99,
    description: "A dystopian novel about totalitarianism and surveillance.",
    cover: "https://via.placeholder.com/150x200?text=1984"
  },
  {
    id: 3,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    price: 10.99,
    description: "A romantic novel of manners set in Georgian England.",
    cover: "https://via.placeholder.com/150x200?text=Pride+and+Prejudice"
  },
  {
    id: 4,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
    price: 13.99,
    description: "A story of wealth, love, and the American Dream in the 1920s.",
    cover: "https://via.placeholder.com/150x200?text=The+Great+Gatsby"
  },
  {
    id: 5,
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    year: 1997,
    price: 15.99,
    description: "A young wizard's journey at Hogwarts School of Witchcraft and Wizardry.",
    cover: "https://via.placeholder.com/150x200?text=Harry+Potter"
  },
  {
    id: 6,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,
    price: 11.99,
    description: "An adventure of Bilbo Baggins to win a share of treasure guarded by a dragon.",
    cover: "https://via.placeholder.com/150x200?text=The+Hobbit"
  },
  {
    id: 7,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    year: 1951,
    price: 12.99,
    description: "A story about teenage rebellion and alienation.",
    cover: "https://via.placeholder.com/150x200?text=Catcher+in+the+Rye"
  },
  {
    id: 8,
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    year: 1954,
    price: 19.99,
    description: "An epic fantasy adventure about the quest to destroy the One Ring.",
    cover: "https://via.placeholder.com/150x200?text=Lord+of+the+Rings"
  }
];

// API Routes
// GET all books
app.get('/api/books', (req, res) => {
  res.json(books);
});

// GET book by ID
app.get('/api/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);
  
  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ error: 'Book not found' });
  }
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Book Store server is running on http://localhost:${PORT}`);
});
