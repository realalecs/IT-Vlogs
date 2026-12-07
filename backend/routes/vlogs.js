import { Router } from "express"
import mongoose from "mongoose"
import Vlog from "../models/Vlog.js"
import User from "../models/User.js"
import { requireAuth, optionalAuth } from "../middleware/auth.js"
import { uploadVideo, removeUpload } from "../middleware/upload.js"
import { serializeVlog, parseTags, escapeRegex, httpError } from "../utils.js"

const router = Router();
const AUTHOR_FIELDS = "name avatarPath";

async function findVlogOr404(id) {
    if (!mongoose.isValidObjectId(id)) throw httpError(404, "Vlogul nu exista");
    const vlog = await Vlog.findById(id);
    if (!vlog) throw httpError(404, "Vlogul nu exista");
    return vlog;
}

router.get("/", optionalAuth, async (req, res) => {
    const filter = {};
    const tags = parseTags(req.query.tags);
    if (tags.length) filter.tags = { $in: tags };
    const search = String(req.query.search || "").trim();
    if (search) filter.title = { $regex: escapeRegex(search), $options: "i" };

    const vlogs = await Vlog.find(filter).sort({ createdAt: -1 }).populate("author", AUTHOR_FIELDS);
    res.json({ vlogs: vlogs.map((v) => serializeVlog(v, req.user?.id)) });
})

router.get("/top", optionalAuth, async (req, res) => {
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 3, 1), 20);
    const vlogs = await Vlog.aggregate([
        { $addFields: { likeCount: { $size: "$likes" } } },
        { $sort: { likeCount: -1, createdAt: -1 } },
        { $limit: limit },
        { $lookup: { from: "users", localField: "author", foreignField: "_id", as: "author" } },
        { $unwind: "$author" },
    ]);
    res.json({ vlogs: vlogs.map((v) => serializeVlog(v, req.user?.id)) });
})

router.get("/:id", optionalAuth, async (req, res) => {
    const vlog = await findVlogOr404(req.params.id);
    await vlog.populate("author", AUTHOR_FIELDS);
    res.json({ vlog: serializeVlog(vlog, req.user?.id) });
})

router.post("/", requireAuth, uploadVideo, async (req, res) => {
    const { title = "", description = "", tags } = req.body || {};
    const errors = {};
    if (!req.file) errors.video = "Incarca un video";
    if (!title.trim()) errors.title = "Titlul este obligatoriu";
    if (!description.trim()) errors.description = "Descrierea este obligatorie";
    if (Object.keys(errors).length) {
        if (req.file) removeUpload(req.file.filename);
        return res.status(400).json({ message: "Date invalide", errors });
    }
    const vlog = await Vlog.create({
        title, description,
        tags: parseTags(tags),
        videoPath: req.file.filename,
        author: req.user.id,
    });
    await vlog.populate("author", AUTHOR_FIELDS);
    res.status(201).json({ vlog: serializeVlog(vlog, req.user.id) });
})

// Owner only. The video file itself is not replaceable.
router.patch("/:id", requireAuth, async (req, res) => {
    const vlog = await findVlogOr404(req.params.id);
    if (String(vlog.author) !== req.user.id) return res.status(403).json({ message: "Poti edita doar vlogurile tale" });

    const { title, description, tags } = req.body || {};
    if (title !== undefined) {
        if (!String(title).trim()) return res.status(400).json({ message: "Titlul este obligatoriu", errors: { title: "Titlul este obligatoriu" } });
        vlog.title = title;
    }
    if (description !== undefined) {
        if (!String(description).trim()) return res.status(400).json({ message: "Descrierea este obligatorie", errors: { description: "Descrierea este obligatorie" } });
        vlog.description = description;
    }
    if (tags !== undefined) vlog.tags = parseTags(tags);
    await vlog.save();
    await vlog.populate("author", AUTHOR_FIELDS);
    res.json({ vlog: serializeVlog(vlog, req.user.id) });
})

router.delete("/:id", requireAuth, async (req, res) => {
    const vlog = await findVlogOr404(req.params.id);
    const isOwner = String(vlog.author) === req.user.id;
    const isAdmin = !isOwner && (await User.exists({ _id: req.user.id, role: "admin" }));
    if (!isOwner && !isAdmin) return res.status(403).json({ message: "Nu ai voie sa stergi acest vlog" });
    await vlog.deleteOne();
    removeUpload(vlog.videoPath);
    res.json({ message: "Vlog sters" });
})

router.post("/:id/like", requireAuth, async (req, res) => {
    const vlog = await findVlogOr404(req.params.id);
    const liked = vlog.likes.some((u) => String(u) === req.user.id);
    const updated = await Vlog.findByIdAndUpdate(
        vlog._id,
        liked ? { $pull: { likes: req.user.id } } : { $addToSet: { likes: req.user.id } },
        { returnDocument: "after" },
    );
    res.json({ liked: !liked, likes: updated.likes.length });
})

router.post("/:id/view", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Vlogul nu exista" });
    const updated = await Vlog.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { returnDocument: "after" });
    if (!updated) return res.status(404).json({ message: "Vlogul nu exista" });
    res.json({ views: updated.views });
})

export default router;
