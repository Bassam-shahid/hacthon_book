import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("TypeScript project running on localhost!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
