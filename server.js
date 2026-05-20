import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import dotenv from "dotenv";

import taskRouter from "./src/routes/taskRoutes.js";
import { securityHeaders } from "./src/middleware/security.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(securityHeaders);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "TaskFlow API is running successfully"
    });
});

app.use("/api/tasks", taskRouter);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: "Route not found"
    });
});

app.listen(PORT, () => {
    console.log(`TaskFlow API running on port ${PORT}`);
});