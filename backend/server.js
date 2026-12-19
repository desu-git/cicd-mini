const express = require("express");
const app = express();

// Allow the S3-hosted frontend to call this API (CORS)
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/api/hello", (req, res) => res.json({ message: "Hello World from the Backend (v1)" }));
app.get("/health", (req, res) => res.send("ok"));

if (require.main === module) {
  app.listen(3000, () => console.log("Listening on port 3000"));
}
module.exports = app;
