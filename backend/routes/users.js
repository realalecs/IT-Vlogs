import { Router } from "express"
import User from "../models/User.js"
import Vlog from "../models/Vlog.js"
import { requireAuth } from "../middleware/auth.js"
import { uploadAvatar, removeUpload } from "../middleware/upload.js"
import { serializeVlog } from "../utils.js"

const router = Router();

router.get("/me", requireAuth, async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(401).json({ message: "Contul nu mai exista" });
    const vlogs = await Vlog.find({ author: user._id }).sort({ createdAt: -1 }).populate("author", "name avatarPath");
    res.json({ user, vlogs: vlogs.map((v) => serializeVlog(v, user._id)) });
})

router.patch("/me", requireAuth, uploadAvatar, async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) {
        if (req.file) removeUpload(req.file.filename);
        return res.status(401).json({ message: "Contul nu mai exista" });
    }
    const { name, phone } = req.body || {};
    const errors = {};
    if (name !== undefined && name.trim().length < 2) errors.name = "Numele trebuie sa aiba minim 2 caractere";
    if (phone !== undefined && !/^\+?[0-9 ]{9,15}$/.test(phone.trim())) errors.phone = "Numar de telefon invalid";
    if (Object.keys(errors).length) {
        if (req.file) removeUpload(req.file.filename);
        return res.status(400).json({ message: "Date invalide", errors });
    }
    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (req.file) {
        removeUpload(user.avatarPath);
        user.avatarPath = req.file.filename;
    }
    await user.save();
    res.json({ user });
})

export default router;
