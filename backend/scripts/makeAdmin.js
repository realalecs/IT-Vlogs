// npm run make-admin -- alex@lsac.ro
import "dotenv/config"
import mongoose from "mongoose"
import User from "../models/User.js"

const email = process.argv[2]?.toLowerCase();
if (!email) process.exit(1);

await mongoose.connect(process.env.MONGO_URI);
const user = await User.findOneAndUpdate({ email }, { role: "admin" }, { returnDocument: "after" });
console.log(user ? `${user.email} e admin` : `Nu exista mail-ul ${email}`);
await mongoose.disconnect();
process.exit(user ? 0 : 1);
