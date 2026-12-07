import { Router } from "express"
import bcrypt from "bcryptjs"
import User from "../models/User.js"
import { signToken } from "../middleware/auth.js"

const router = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9 ]{9,15}$/;

router.post("/register", async (req, res) => {
    const { name = "", phone = "", email = "", password = "", confirmPassword = "" } = req.body || {};
    const errors = {};
    if (name.trim().length < 2) errors.name = "Numele trebuie sa aiba minim 2 caractere";
    if (!PHONE_RE.test(phone.trim())) errors.phone = "Numar de telefon invalid";
    if (!EMAIL_RE.test(email.trim())) errors.email = "Email invalid";
    if (password.length < 6) errors.password = "Parola trebuie sa aiba minim 6 caractere";
    if (password !== confirmPassword) errors.confirmPassword = "Parolele nu coincid";
    if (Object.keys(errors).length) return res.status(400).json({ message: "Date invalide", errors });

    if (await User.exists({ email: email.trim().toLowerCase() })) {
        return res.status(409).json({ message: "Exista deja un cont cu acest email", errors: { email: "Email deja folosit" } });
    }

    const user = await User.create({
        name, phone, email,
        passwordHash: await bcrypt.hash(password, 10),
    });
    res.status(201).json({ user });
})

router.post("/login", async (req, res) => {
    const { email = "", password = "" } = req.body || {};
    const user = await User.findOne({ email: String(email).trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(String(password), user.passwordHash))) {
        return res.status(401).json({ message: "Email sau parola gresite" });
    }
    res.json({ token: signToken(user), user });
})

export default router;
