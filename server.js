import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Dynamic mock data
const gamepasses = [
  { id: 1, name: "VIP Access", price: 100 },
  { id: 2, name: "2x XP Boost", price: 75 },
  { id: 3, name: "Golden Sword", price: 200 },
];

// ✅ Routes
app.get("/", (req, res) => {
  res.send("✅ Dynamic GamePass API is live!");
});

app.get("/gamepasses", (req, res) => {
  res.json(gamepasses);
});

// ✅ Port configuration (important for Render!)
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
