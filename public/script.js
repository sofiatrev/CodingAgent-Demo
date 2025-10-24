// Fetch and display all books
async function loadBooks() {
    const booksGrid = document.getElementById('books-grid');
    
    try {
        // Show loading state
        booksGrid.innerHTML = '<div class="loading">Loading books...</div>';
        
        // Fetch books from API
        const response = await fetch('/api/books');
        
        if (!response.ok) {
            throw new Error('Failed to fetch books');
        }
        
        const books = await response.json();
        
        // Clear loading state
        booksGrid.innerHTML = '';
        
        // Display books
        if (books.length === 0) {
            booksGrid.innerHTML = '<div class="loading">No books available</div>';
            return;
        }
        
        books.forEach(book => {
            const bookCard = createBookCard(book);
            booksGrid.appendChild(bookCard);
        });
        
    } catch (error) {
        console.error('Error loading books:', error);
        booksGrid.innerHTML = `
            <div class="error">
                Failed to load books. Please try again later.
            </div>
        `;
    }
}

// Create a book card element
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    card.innerHTML = `
        <img src="${book.cover}" alt="${book.title}" class="book-cover">
        <h2 class="book-title">${book.title}</h2>
        <p class="book-author">by ${book.author}</p>
        <p class="book-year">Published: ${book.year}</p>
        <p class="book-description">${book.description}</p>
        <p class="book-price">$${book.price.toFixed(2)}</p>
    `;
    
    return card;
}

// Load books when page loads
document.addEventListener('DOMContentLoaded', loadBooks);
