import multer from "multer"
import path from "node:path"
import fs from "node:fs"
import crypto from "node:crypto"
import { fileURLToPath } from "node:url"

export const UPLOAD_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, "");
        cb(null, crypto.randomUUID() + ext);
    },
});

const EXTENSIONS = {
    "video/": [".mp4", ".webm", ".mov", ".mkv", ".ogv", ".m4v"],
    "image/": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
};

function onlyType(prefix) {
    return (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const genericMime = file.mimetype === "application/octet-stream";
        if (file.mimetype.startsWith(prefix) || (genericMime && EXTENSIONS[prefix].includes(ext))) {
            return cb(null, true);
        }
        const err = new Error(`Fisierul trebuie sa fie de tip ${prefix}*`);
        err.status = 400;
        cb(err);
    };
}

export const uploadVideo = multer({
    storage,
    limits: { fileSize: 200 * 1024 * 1024 },
    fileFilter: onlyType("video/"),
}).single("video");

export const uploadAvatar = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: onlyType("image/"),
}).single("avatar");

export const fileUrl = (name) => (name ? `/uploads/${name}` : null);

export function removeUpload(name) {
    if (!name) return;
    fs.promises.unlink(path.join(UPLOAD_DIR, path.basename(name))).catch(() => {});
}
