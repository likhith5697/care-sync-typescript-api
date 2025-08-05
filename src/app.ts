import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import hospitalRoutes from "./routes/hospitalRoutes";
import nurseRoutes from "./routes/nurseRoutes";


dotenv.config();

const app = express();
app.use(express.json());

app.use("/hospitals", hospitalRoutes);
app.use("/nurses", nurseRoutes);

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/devdb";

mongoose
    .connect(MONGO_URL)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));

app.listen(4000, () => {
    console.log("Listening to port 4000");

})
export default app;