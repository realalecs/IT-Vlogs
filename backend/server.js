import "dotenv/config"
import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import multer from "multer"
import { UPLOAD_DIR } from "./middleware/upload.js"
import authRoutes from "./routes/auth.js"
import userRoutes from "./routes/users.js"
import vlogRoutes from "./routes/vlogs.js"
import tagRoutes from "./routes/tags.js"

const app = express();
const PORT = process.env.PORT || 6969;

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    console.error("Lipsesc MONGO_URI sau JWT_SECRET din .env (vezi .env.example)");
    process.exit(1);
}

app.use(cors())
app.use(express.json())
app.use("/uploads", express.static(UPLOAD_DIR))

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/vlogs", vlogRoutes)
app.use("/api/tags", tagRoutes)

app.use((req, res) => res.status(404).json({ message: "Not found" }))

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        const msg = err.code === "LIMIT_FILE_SIZE" ? "Fisierul este prea mare" : err.message;
        return res.status(400).json({ message: msg });
    }
    if (err.status) return res.status(err.status).json({ message: err.message });
    if (err.name === "CastError") return res.status(404).json({ message: "Not found" });
    if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
    console.error(err);
    res.status(500).json({ message: "Eroare de server" });
})

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("da ma daa");
    app.listen(PORT, () => {
        console.log(`Viata de caine pe portul ${PORT}`);
    })
}).catch((e) => {
    console.error(e);
    process.exit(1);
})
