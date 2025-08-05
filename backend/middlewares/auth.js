import jwt from "jsonwebtoken";

export default function (req, res, next) {
  // Get token from header
  const authHeader = req.header("Authorization");

  // Check if no token
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }
  const token = authHeader.split(" ")[1];

  // Verify token
  try {
    const decoded = jwt.verify(token, 'dfa9fbf41c88db2c0ecb538dde023ac694a00d1c313291d44da32f4db280eec9');
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is not valid" });
  }
}
