require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const supabase = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/workers", require("./routes/workerRoutes"));
app.use("/api/materials", require("./routes/materialRoutes"));
app.use("/api/expenses", require("./routes/expenseRoutes"));
app.use("/api/schedules", require("./routes/scheduleRoutes"));

app.get("/api/dashboard", require("./controllers/dashboardController").getSummary);

app.use(express.static(path.join(__dirname, "../frontend")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.get("/api/health", async (req, res) => {
  const { error } = await supabase.from("projects").select("id").limit(1);
  if (error) return res.status(500).json({ status: "error", database: "disconnected", message: error.message });
  res.json({ status: "ok", database: "connected" });
});

if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
  app.listen(PORT, () => console.log(`SiteSphere running at http://localhost:${PORT}`));
}

module.exports = app;