import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import eventRoutes from "./routes/event.routes.js";
import registrationRoutes from "./routes/registration.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",").map(url => url.trim()) : true
}));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ message: "Campus Event API is running." });
});

app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found." }));

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer();
