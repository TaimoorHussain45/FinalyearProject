import User from "../models/User.js";

export default async function (req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    
    if (user.role !== 'admin') {
      return res.status(403).json({ 
        success: false,
        message: "Not authorized as admin" 
      });
    }
    
    next();
  } catch (err) {
    console.error("Admin check error:", err);
    res.status(500).json({ 
      success: false,
      message: "Server error during admin check" 
    });
  }
}