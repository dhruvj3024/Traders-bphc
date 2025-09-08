const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Serve frontend static files (HTML, CSS, JS, assets)
app.use(express.static(path.join(__dirname,"..","frontend")));

// Serve index.html explicitly on root path, in case static middleware misses it
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname,"..", "frontend", "index.html"));
});

// GET /events - Return events from JSON file
app.get("/events", (req, res) => {
  fs.readFile(path.join(__dirname, "events.json"), "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Unable to read events." });
    res.json(JSON.parse(data));
  });
});

// GET /members - Return members from JSON file
app.get("/members", (req, res) => {
  fs.readFile(path.join(__dirname, "members.json"), "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Unable to read members." });
    res.json(JSON.parse(data));
  });
});

// POST /contact - Save contact form submissions
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }
  const contactsPath = path.join(__dirname, "contacts.json");
  fs.readFile(contactsPath, "utf8", (err, data) => {
    let contacts = [];
    if (!err && data) contacts = JSON.parse(data);
    contacts.push({ name, email, message, time: Date.now() });
    fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2), (err) => {
      if (err) {
        console.error("Error writing contacts.json:", err);
        return res.status(500).json({ error: "Failed to save contact." });
      }
      res.json({ status: "Contact saved." });
    });
  });
});


// Basic Authentication middleware for protected routes
function basicAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).set('WWW-Authenticate', 'Basic').send('Auth required');
  const [user, pass] = Buffer.from(auth.split(' ')[1], 'base64').toString().split(':');
  if (user === 'admin' && pass === 'password') return next();
  res.status(401).set('WWW-Authenticate', 'Basic').send('Auth required');
}

// POST /events - Add new event (protected by basic auth)
app.post("/events", basicAuth, (req, res) => {
  const { title, date, description } = req.body;
  if (!title || !date) return res.status(400).json({ error: "Missing event data." });
  fs.readFile(path.join(__dirname, "backend", "events.json"), "utf8", (err, data) => {
    let events = data ? JSON.parse(data) : [];
    events.push({ title, date, description });
    fs.writeFile(path.join(__dirname, "backend", "events.json"), JSON.stringify(events, null, 2), () => {});
    res.json({ status: "Event added!" });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Traders@BPHC API running at http://localhost:${PORT}`);
});
