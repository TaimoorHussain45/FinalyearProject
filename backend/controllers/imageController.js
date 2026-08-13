import cloudinary from "../utils/cloudinary.js";

export const uploadProductImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image file provided",
      });
    }

    const publicId = req.file.filename;
    let imageUrl = req.file.path;

    // Ensure we always return the full Cloudinary secure_url, not public_id
    if (!imageUrl?.startsWith("http")) {
      imageUrl = cloudinary.url(publicId, { secure: true });
    }

    res.status(200).json({
      success: true,
      message: "Image uploaded successfully",
      imageUrl,
      imagePublicId: publicId,
    });
  } catch (error) {
    console.error("Image upload error:", error);
    res.status(500).json({
      success: false,
      message: "Image upload failed",
      error: error.message,
    });
  }
};
