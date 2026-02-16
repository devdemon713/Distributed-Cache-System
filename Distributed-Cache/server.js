const express = require("express");
const redis = require("redis");
const axios = require("axios");

const app = express();

const client = redis.createClient({
  url: "redis://redis-master:6379"
});

client.connect().catch(console.error);

app.get("/data", async (req, res) => {
  try {
    const cache = await client.get("posts");

    if (cache) {
      return res.json({ source: "cache", data: JSON.parse(cache) });
    }

    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");

    await client.set("posts", JSON.stringify(response.data), { EX: 60 });

    res.json({ source: "api", data: response.data });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
