import jwt from "jsonwebtoken"

function readToken(req) {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) return null;
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        return { id: payload.id, role: payload.role };
    } catch {
        return null;
    }
}

export function requireAuth(req, res, next) {
    const user = readToken(req);
    if (!user) return res.status(401).json({ message: "Trebuie sa fii logat" });
    req.user = user;
    next();
}

export function optionalAuth(req, res, next) {
    req.user = readToken(req);
    next();
}

export function signToken(user) {
    return jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
}
