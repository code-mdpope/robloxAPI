import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // same effect as require('dotenv').config()

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ✅ Base Roblox API route
app.get("/", (req, res) => {
  res.send("✅ Dynamic Roblox GamePass API is live!");
});

// ✅ Dynamic endpoint: get all gamepasses by universe ID
app.get("/api/gamepasses/:universeId", async (req, res) => {
  const { universeId } = req.params;

  try {
    const url = `https://games.roblox.com/v1/universes/${universeId}/game-passes?sortOrder=Asc&limit=100`;
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to fetch gamepasses" });
    }

    const data = await response.json();
    const formatted = data.data?.map((pass) => ({
      id: pass.id,
      name: pass.name,
      price: pass.price,
      isForSale: pass.isForSale,
      productId: pass.productId,
      created: pass.created,
      updated: pass.updated,
    })) || [];

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Optional: fetch single gamepass by ID
app.get("/api/gamepass/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const url = `https://apis.roblox.com/game-passes/v1/game-passes/${id}`;
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({ error: "Gamepass not found" });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
