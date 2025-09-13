import jwt from "jsonwebtoken";
import User from "../models/User.js";

const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    console.log("Auth header:", header); // debug

    if (!header) return res.status(401).json({ message: "No token provided" });

    const token = header.split(" ")[1];
    console.log("Token received:", token); // debug

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      console.error("JWT verify error:", err.message);
      return res.status(401).json({ message: "Token not valid" });
    }

    console.log("Decoded payload:", decoded);

    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      console.error("User not found for id:", decoded.id);
      return res
        .status(401)
        .json({ message: "Invalid token - user not found" });
    }

    next();
  } catch (error) {
    console.error("Auth middleware unexpected error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export default authMiddleware;
