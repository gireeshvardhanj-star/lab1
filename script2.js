// Sample book data
const books = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
    { title: "1984", author: "George Orwell", year: 1949 },
    { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
    { title: "Pride and Prejudice", author: "Jane Austen", year: 1813 },
    { title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951 }
];

// Function to create book card
function createBookCard(book) {
    const col = document.createElement('div');
    col.className = 'col';

    const card = document.createElement('div');
    card.className = 'card h-100';

    card.innerHTML = `
        <div class="card-body">
            <h5 class="card-title">${book.title}</h5>
            <p class="card-text"><strong>Author:</strong> ${book.author}</p>
            <p class="card-text"><strong>Year:</strong> ${book.year}</p>
        </div>
    `;

    col.appendChild(card);
    return col;
}

// Function to display books
function displayBooks(books) {
    const bookList = document.getElementById('bookList');
    bookList.innerHTML = ''; // Clear previous content

    books.forEach(book => {
        bookList.appendChild(createBookCard(book));
    });
}

// Display books on page load
displayBooks(books);
