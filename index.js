const express = require("express");
const path = require("path");
const { connectToMongoDB } = require("./connect");
const urlRoutes = require("./routes/url");
const URL = require("./models/url");

const app = express();
const port = 8002;

// 🔗 Connect DB
connectToMongoDB("mongodb://localhost:27017/short-url")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error(err));

// 🔧 Middlewares
app.use(express.json());

// ✅ Serve frontend
app.use(express.static(path.join(__dirname, "frontend")));

// ✅ API routes
app.use("/url", urlRoutes);

// ✅ Redirect route
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
    { new: true }
  );

  if (!entry) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(entry.redirectURL);
});

// 🚀 Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
