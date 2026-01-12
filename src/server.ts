import app from "./app";
import dotenv from "dotenv";
import connectDB from "./config/db";

const PORT = process.env.PORT || 3000;

dotenv.config();

connectDB()


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
