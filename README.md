# CodingAgent-Demo

## Book Store App

A basic book-store web application built with Node.js, Express, and vanilla JavaScript. This app displays a collection of books with sample data.

### Features

- Display a collection of books with titles, authors, prices, and descriptions
- REST API to fetch all books or a specific book by ID
- Responsive design that works on desktop and mobile devices
- Clean, modern UI with gradient background and card-based layout

### Prerequisites

- Node.js (version 12 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd CodingAgent-Demo
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

### API Endpoints

- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get a specific book by ID

### Sample API Response

```json
{
  "id": 1,
  "title": "To Kill a Mockingbird",
  "author": "Harper Lee",
  "year": 1960,
  "price": 12.99,
  "description": "A classic novel depicting racial injustice in the American South.",
  "cover": "https://via.placeholder.com/150x200?text=To+Kill+a+Mockingbird"
}
```

### Project Structure

```
CodingAgent-Demo/
├── public/
│   ├── index.html    # Main HTML page
│   ├── styles.css    # CSS styling
│   └── script.js     # Frontend JavaScript
├── server.js         # Express server with API and sample data
├── package.json      # Project dependencies and scripts
└── README.md         # This file
```

### Technologies Used

- **Backend**: Node.js, Express
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Data**: In-memory sample book data

### Sample Data

The app includes 8 classic books with details including:
- To Kill a Mockingbird
- 1984
- Pride and Prejudice
- The Great Gatsby
- Harry Potter and the Sorcerer's Stone
- The Hobbit
- The Catcher in the Rye
- The Lord of the Rings
