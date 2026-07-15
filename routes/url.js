const express = require("express");
const {
  handleGenerateNEWShortURL,
  handleGetURLAnalytics,
  handleGetAllURLs // ✅ MUST be destructured here
} = require("../controllers/url");

const router = express.Router();

router.post("/", handleGenerateNEWShortURL);
router.get("/analytics/:shortId", handleGetURLAnalytics);

router.get("/all", handleGetAllURLs); // ✅ New route for getting all URLs

module.exports = router;
