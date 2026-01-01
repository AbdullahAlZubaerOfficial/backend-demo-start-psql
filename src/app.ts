import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("API running hayat ");
});

export default app;
