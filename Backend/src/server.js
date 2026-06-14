import express from "express";
import dotenv from "dotenv"
import cors from "cors";
import bodyParser from "body-parser";

import notesRoutes from "./Routes/notesRoutes.js";
import authRoutes from "./Routes/authRoutes.js";
import {connectDB} from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
// import ratelimit from "./config/upstash.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// middleware
// app.use(bodyParser.json());
app.use(express.json());
app.use((req, res, next) => {
    console.log("Reqest method is", req.method, "& request url is", req.url);
    next();
});
app.use(cors(
    {
        origin: "http://localhost:5173",
    },
));
app.use(rateLimiter);
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);


connectDB().then(
    () => {
        app.listen(
            5001,
            () => {
                console.log("Server started on port", PORT);
            }
        );
    }
);
