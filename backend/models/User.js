import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    avatarPath: { type: String },
}, {
    timestamps: true,
    toJSON: {
        transform: (doc, ret) => {
            delete ret.passwordHash;
            delete ret.__v;
            ret.avatarUrl = ret.avatarPath ? `/uploads/${ret.avatarPath}` : null;
            delete ret.avatarPath;
            return ret;
        },
    },
})

export default mongoose.model("User", userSchema);
