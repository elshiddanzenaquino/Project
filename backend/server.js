const express = require("express");
const { Pool } = require("pg");
const bodyParser = require("body-parser");
const path = require("path");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
const port = 3000;
const saltRounds = 10;
const jwtSecret = "your_strong_and_secret_key";

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "registration",
  password: "Periodica",
  port: 5432,
});

// Middleware function to protect routes
const authenticateToken = (req, res, next) => {
  // 1. Get the token from the Authorization header (sent by the client-side JS fetch)
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Format: Bearer TOKEN

  if (token == null) {
    return res.status(401).send("Authentication required."); // No token present
  }

  // 2. Verify the token using the secret key
  jwt.verify(token, jwtSecret, (err, user) => {
    if (err) {
      return res.status(403).send("Invalid or expired token."); // Token is invalid/expired
    }
    // 3. If valid, attach user info to the request object and proceed to the route handler
    req.user = user;
    next();
  });
};

// --- NEW PROTECTED ROUTE EXAMPLE ---
app.get("/api/dashboard-data", authenticateToken, (req, res) => {
  // This route will ONLY run if 'authenticateToken' successfully validated the user
  console.log(`Access granted to dashboard for user: ${req.user.name}`);
  res.json({
    message: `Welcome to the dashboard, ${req.user.name}!`,
    data: "Secret user data.",
  });
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const query =
      "SELECT id, name, email, password_hash FROM users WHERE email = $1";
    const result = await pool.query(query, [email]);

    if (result.rows.length === 0) {
      return res.status(401).send("Invalid email or password.");
    }

    const user = result.rows[0]; // Access the first row
    const storedHash = user.password_hash;
    const passwordMatch = await bcrypt.compare(password, storedHash);

    if (passwordMatch) {
      // GENERATE THE JWT TOKEN
      const token = jwt.sign(
        { userId: user.id, email: user.email, name: user.name },
        jwtSecret,
        { expiresIn: "1h" } // Token expires in 1 hour
      );

      // Send the token back to the client as a JSON response
      console.log(`User logged in: ${email}, issued token.`);
      res.status(200).json({
        message: "Login successful! Redirecting...",
        token: token, // The client side login.js will capture this
      });
    } else {
      res.status(401).send("Invalid email or password.");
    }
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).send("An error occurred during login.");
  }
});
// Registration
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Hash the plain password text
    const passwordHash = await bcrypt.hash(password, saltRounds);
    // Save hash password not the plain text
    const query =
      "INSERT INTO users(name, email, password_hash) VALUES($1, $2, $3)";
    const values = [name, email, passwordHash];

    await pool.query(query, values);
    console.log(`Successfully registered user via JS fetch: ${name}`);
    res.status(201).send("Registration successful!");
  } catch (err) {
    // Check for unique email constraint violations if applicable
    if (err.code === "23505") {
      // PostgreSQL unique constraint violation error code
      console.error("Duplicate email error:", err.detail);
      return res
        .status(409)
        .send("Error: That email address is already registered.");
    }
    console.error("Database insertion error:", err);
    res.status(500).send("An error occurred during registration.");
  }
});

app.get("/profile", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token provided." });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    // Send username to frontend
    res.json({
      username: decoded.username,
      message: `Welcome, ${decoded.username}!`,
    });
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token." });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
