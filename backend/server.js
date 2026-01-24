require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");

const app = express();

/* ===================== MIDDLEWARE ===================== */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:5173", // Vite frontend
    credentials: true
  })
);

app.use(
  session({
    name: "nourishnet.sid",
    secret: process.env.SESSION_SECRET || "nourishnet_secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // true only if HTTPS
      maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
  })
);

/* ===================== DATABASE CONNECTIONS ===================== */
const foodDB = mongoose.createConnection(process.env.MONGO_URI_FOOD);
const orgDB = mongoose.createConnection(process.env.MONGO_URI_ORG);

foodDB.once("open", () =>
  console.log(" Connected to Food database")
);

orgDB.once("open", () =>
  console.log(" Connected to Organisation database")
);

/* ===================== MODELS (TEMP – MOVE LATER) ===================== */
const foodSchema = new mongoose.Schema(
  {
    name: String,
    foodType: String,
    quantity: Number,
    freshSpan: Number,
    locationDescription: String
  },
  { timestamps: true }
);

const Food = foodDB.model("Food", foodSchema);

/* ===================== HEALTH CHECK ===================== */
app.get("/api", (req, res) => {
  res.json({
    status: "OK",
    message: "NourishNet Backend is running "
  });
});

/* ===================== DASHBOARD ===================== */
app.get("/api/dashboard-data", async (req, res) => {
  try {
    const foodEntries = await Food.find().sort({ createdAt: -1 });

    // Later: fetch from Organisation DB using session
    const acceptedFoodEntries = [];

    res.json({
      foodEntries,
      acceptedFoodEntries
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ===================== ADD FOOD (HOME PAGE) ===================== */
app.post("/api/add-food", async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (err) {
    console.error("Add food error:", err);
    res.status(500).json({ error: "Failed to add food" });
  }
});

/* ===================== DELETE / ACCEPT FOOD ===================== */
app.post("/api/delete-food/:id", async (req, res) => {
  try {
    const { quantity } = req.body;
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ error: "Food not found" });
    }

    if (quantity < food.quantity) {
      food.quantity -= quantity;
      await food.save();
      return res.json({ updatedFood: food });
    } else {
      await food.deleteOne();
      return res.json({ deleted: true });
    }
  } catch (err) {
    console.error("Delete food error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ===================== CLEAR ACCEPTED FOOD (CONFIRM CODE) ===================== */
app.post("/api/clear-accepted-food", (req, res) => {
  // Later: clear organisation accepted foods
  res.json({ cleared: true });
});

/* ===================== AUTH PLACEHOLDERS ===================== */
// These endpoints exist so frontend does NOT break
app.post("/api/login", (req, res) => {
  req.session.user = { role: req.body.DBtype };
  res.json({ success: true });
});

app.post("/api/osignup", (req, res) => {
  res.json({ success: true });
});

app.post("/api/volsignup", (req, res) => {
  res.json({ success: true });
});

/* ===================== SERVER ===================== */
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
