const express = require("express");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();
const port = 3000; // ✅ Added this line
console.log("🚀 Starting server...");


app.use(bodyParser.json());
app.use(cors());

const SECRET_KEY = "secret123";

// --- Sample Book Data ---
let books = {
  1: { title: "Book One", author: "Alice", reviews: {} },
  2: { title: "Book Two", author: "Bob", reviews: {} },
  3: { title: "Book Three", author: "Alice", reviews: {} }
};

// --- Sample Users ---
let users = [];

// Middleware to verify token
function authenticateToken(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ message: "Token required" });
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
}

// 🟢 Task 1: Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// 🟢 Task 2: Get book by ISBN
app.get("/books/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  res.json(books[isbn] || { message: "Book not found" });
});

// 🟢 Task 3: Get books by Author
app.get("/books/author/:author", (req, res) => {
  const author = req.params.author.toLowerCase();
  const result = Object.values(books).filter(b => b.author.toLowerCase() === author);
  res.json(result.length ? result : { message: "No books by that author" });
});

// 🟢 Task 4: Get books by Title
app.get("/books/title/:title", (req, res) => {
  const title = req.params.title.toLowerCase();
  const result = Object.values(books).filter(b => b.title.toLowerCase().includes(title));
  res.json(result.length ? result : { message: "No books found with that title" });
});

// 🟢 Task 5: Get book reviews
app.get("/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book.reviews);
});

// 🟢 Task 6: Register New User
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: "User already exists" });
  }
  const hashed = await bcrypt.hash(password, 10);
  users.push({ username, password: hashed });
  res.json({ message: "User registered successfully" });
});

// 🟢 Task 7: Login as Registered User
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" });
  res.json({ message: "Login successful", token });
});

// 🟢 Task 8: Add/Modify Book Review
app.post("/review/:isbn", authenticateToken, (req, res) => {
  const isbn = req.params.isbn;
  const { review } = req.body;
  const book = books[isbn];
  if (!book) return res.status(404).json({ message: "Book not found" });
  book.reviews[req.user.username] = review;
  res.json({ message: "Review added/updated", reviews: book.reviews });
});

// 🟢 Task 9: Delete Review by User
app.delete("/review/:isbn", authenticateToken, (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (!book) return res.status(404).json({ message: "Book not found" });
  delete book.reviews[req.user.username];
  res.json({ message: "Review deleted", reviews: book.reviews });
});

  
// Start server
app.listen(port, () => {
  console.log(`✅ Server running successfully on http://localhost:${port}`);
});
