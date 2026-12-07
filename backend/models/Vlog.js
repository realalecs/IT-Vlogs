import mongoose from "mongoose"

const vlogSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    videoPath: { type: String, required: true },
    tags: { type: [{ type: String, trim: true, lowercase: true }], index: true, default: [] },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    likes: { type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], default: [] },
    views: { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.model("Vlog", vlogSchema);
