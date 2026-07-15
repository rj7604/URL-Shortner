const shortid = require("shortid");
const URL = require("../models/url");

async function handleGenerateNEWShortURL(req, res) {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortId = shortid();

  await URL.create({
    shortId,
    redirectURL: url,
    visitHistory: []
  });

  return res.json({ id: shortId });
}

async function handleGetURLAnalytics(req, res) {
  const shortId = req.params.shortId;

  const result = await URL.findOne({ shortId });

  if (!result) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.json({
    totalClicks: result.visitHistory.length,
    visitHistory: result.visitHistory
  });
}

async function handleGetAllURLs(req, res) {
  const urls = await URL.find({});

  return res.json(
    urls.map(u => ({
      shortId: u.shortId,
      redirectURL: u.redirectURL,
      totalClicks: u.visitHistory.length,
      visitHistory: u.visitHistory
    }))
  );
}

module.exports = {
  handleGenerateNEWShortURL,
  handleGetURLAnalytics,
  handleGetAllURLs
};
