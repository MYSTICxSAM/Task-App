import express from "express";
import cors from "cors";
import sequelize from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/auth.js"; // ADD THIS
import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT;
const app = express();

app.use(cors());
app.use(express.json());

//  AUTH ROUTES
app.use("/api/auth", authRoutes);

// EXISTING TASK ROUTES
app.use("/api/tasks", taskRoutes);

// Sync DB
sequelize.sync().then(() => {
  console.log(" Database synced");
});

// Start Server
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
