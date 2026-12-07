import { Router } from "express"
import Vlog from "../models/Vlog.js"
import { escapeRegex } from "../utils.js"

const router = Router();

router.get("/", async (req, res) => {
    const search = String(req.query.search || "").trim().toLowerCase();
    let tags = await Vlog.distinct("tags");
    if (search) {
        const re = new RegExp(escapeRegex(search), "i");
        tags = tags.filter((t) => re.test(t));
    }
    res.json({ tags: tags.sort() });
})

export default router;
