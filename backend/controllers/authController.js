import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getAuthCollection } from "../data/mongoClient.js"; 

const handleLogin = async (req, res, next) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    }

    const db = getAuthCollection();
    const foundUser = await db.collection("users").findOne({ email });

    if (!foundUser) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const storedHash = foundUser.password ?? foundUser.passwordHash;
    if (!storedHash) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const match = await bcrypt.compare(password, storedHash);
    if (!match) {
      return res.status(401).json({ message: "Invalid password." });
    }

    const accessToken = jwt.sign(
      {
        UserInfo: {
          email: foundUser.email,
          role: foundUser.role,
          id: foundUser._id.toString(),
        },
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      accessToken,
      user: {
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export default handleLogin;