require("dotenv").config();

const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/users", require("./src/routes/userRoutes"));
app.use("/api/records", require("./src/routes/recordRoutes"));
app.use("/api/dashboard", require("./src/routes/dashboard"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Finance Backend API is running",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      users: "/api/users",
      records: "/api/records",
      dashboard: "/api/dashboard",
    },
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.url}`,
  });
});

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 Finance Backend running at http://localhost:${PORT}`);
  console.log(`\n📋 Pre-seeded users for testing:`);
  console.log(`   Admin:   admin@finance.com   / admin123`);
  console.log(`   Analyst: analyst@finance.com / analyst123`);
  console.log(`   Viewer:  viewer@finance.com  / viewer123`);
  console.log(`\n📌 API Endpoints:`);
  console.log(`   POST   /api/auth/login`);
  console.log(`   GET    /api/auth/me`);
  console.log(`   POST   /api/auth/register    (admin only)`);
  console.log(`   GET    /api/users            (admin only)`);
  console.log(`   GET    /api/records`);
  console.log(`   POST   /api/records          (admin + analyst)`);
  console.log(`   PATCH  /api/records/:id      (admin only)`);
  console.log(`   DELETE /api/records/:id      (admin only)`);
  console.log(`   GET    /api/dashboard/summary`);
  console.log(`   GET    /api/dashboard/by-category`);
  console.log(`   GET    /api/dashboard/trends`);
  console.log(`   GET    /api/dashboard/recent\n`);
});