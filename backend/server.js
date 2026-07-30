require("dotenv").config();
const express = require("express");
const cors = require("cors");
const agentRoutes = require("./routes/agentRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/agents", agentRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "SmartGov AI" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`SmartGov AI backend running on http://localhost:${PORT}`);
});
