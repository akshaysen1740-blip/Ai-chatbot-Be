import express, { Request, Response, Application } from "express";
import authRoutes from "./routes/auth.routes";
import cors from "cors";
import chatRoutes from "./routes/chat.routes";


const app: Application = express();

// middleware

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api", chatRoutes);

export default app;
