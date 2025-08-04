// controllers/imageController.js
export const uploadProductImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image file provided",
      });
    }

    console.log("Uploaded file:", req.file);
    console.log("File path:", req.file.path);
    console.log("File filename:", req.file.filename);

    res.status(200).json({
      success: true,
      message: "Image uploaded successfully",
      imagePath: `/uploads/${req.file.filename}`, // Return full relative path
      imagePublicId: req.file.filename,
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
