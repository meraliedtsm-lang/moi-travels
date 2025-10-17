import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/flights", async (req, res) => {
  const { from, to, depart } = req.query;
  try {
    const response = await fetch(
      `https://skyscanner80.p.rapidapi.com/api/v1/flights/search-roundtrip?fromId=${from}-sky&toId=${to}-sky&departDate=${depart}&adults=1&currency=PHP&market=PH`,
      {
        method: "GET",
        headers: {
          "x-rapidapi-key": process.env.SKYSCANNER_API_KEY,
          "x-rapidapi-host": "skyscanner80.p.rapidapi.com"
        }
      }
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch flights" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));