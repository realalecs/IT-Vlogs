import { fileUrl } from "./middleware/upload.js"

export function httpError(status, message) {
    const err = new Error(message);
    err.status = status;
    return err;
}

export const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** "a, B ,a,,c" -> ["a","b","c"] */
export function parseTags(input) {
    const list = Array.isArray(input) ? input : String(input ?? "").split(",");
    return [...new Set(list.map((t) => String(t).trim().toLowerCase()).filter(Boolean))].slice(0, 15);
}

export function serializeVlog(v, userId) {
    const likes = (v.likes || []).map(String);
    const a = v.author || {};
    return {
        _id: v._id,
        title: v.title,
        description: v.description,
        videoUrl: fileUrl(v.videoPath),
        tags: v.tags || [],
        views: v.views || 0,
        likes: likes.length,
        likedByMe: userId ? likes.includes(String(userId)) : false,
        author: { _id: a._id, name: a.name, avatarUrl: fileUrl(a.avatarPath) },
        createdAt: v.createdAt,
        updatedAt: v.updatedAt,
    };
}
