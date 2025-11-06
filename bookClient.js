const axios = require("axios");
const BASE_URL = "http://localhost:3000";

// 🟢 Task 10: Get all books (async/await)
async function getAllBooks() {
  const response = await axios.get(`${BASE_URL}/books`);
  console.log("All Books:", response.data);
}

// 🟢 Task 11: Get book by ISBN (Promise)
function getBookByISBN(isbn) {
  return axios.get(`${BASE_URL}/books/${isbn}`)
    .then(res => console.log("Book by ISBN:", res.data))
    .catch(err => console.error(err.message));
}

// 🟢 Task 12: Get book by Author (Promise)
function getBooksByAuthor(author) {
  return axios.get(`${BASE_URL}/books/author/${author}`)
    .then(res => console.log("Books by Author:", res.data))
    .catch(err => console.error(err.message));
}

// 🟢 Task 13: Get book by Title (Promise)
function getBooksByTitle(title) {
  return axios.get(`${BASE_URL}/books/title/${title}`)
    .then(res => console.log("Books by Title:", res.data))
    .catch(err => console.error(err.message));
}

// Run them all
(async () => {
  await getAllBooks();
  await getBookByISBN(1);
  await getBooksByAuthor("Alice");
  await getBooksByTitle("Book");
})();
