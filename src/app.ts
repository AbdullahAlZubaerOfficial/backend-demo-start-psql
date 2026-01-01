import express from "express";

import errorMiddleware from "./middleware/error.middleware";
import router from "./routes/user.route";

const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use("/api/users", router);

app.use(errorMiddleware);

export default app;
