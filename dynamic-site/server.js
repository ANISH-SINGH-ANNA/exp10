const express = require("express");
const path = require("path");
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/time", (req, res) => res.json({ time: new Date().toString() }));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Dynamic website running on port " + PORT));
