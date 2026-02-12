require("dotenv").config();
const express = require("express");
const path = require("path");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const hpp = require("hpp");

const searchRoutes = require("./routes/searchRoutes"); // keep if you have API routes

const app = express();

/* ===== SECURITY ===== */
app.use(helmet());
app.use(hpp());

app.use(express.json({ limit: "10kb" }));

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*", // allow all for now
  })
);

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
  })
);

/* ===== STATIC FILES ===== */
// Serve public folder (HTML, CSS, images)
app.use(express.static(path.join(__dirname, "../public")));

// Serve src folder (JS scripts)
app.use("/js", express.static(path.join(__dirname)));

/* ===== ROUTES ===== */
app.use("/api/search", require("./routes/searchRoutes"));


// Root route -> index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

/* ===== START SERVER ===== */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
