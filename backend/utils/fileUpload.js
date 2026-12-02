import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary, { isCloudinaryConfigured } from "./cloudinary.js";

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.has(file.mimetype)) {
    cb(null, true);
    return;
  }
  cb(new Error("Only JPG, PNG, WEBP, AVIF, and GIF images are allowed."), false);
};

let uploadSingle = null;

function getUploadSingle() {
  if (!isCloudinaryConfigured()) {
    throw new Error(
      "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in backend/.env"
    );
  }

  if (!uploadSingle) {
    const storage = new CloudinaryStorage({
      cloudinary,
      params: {
        folder: "shopco/products",
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp", "gif", "avif"],
      },
    });

    uploadSingle = multer({
      storage,
      fileFilter,
      limits: { fileSize: 5 * 1024 * 1024, files: 1 },
    }).single("image");
  }

  return uploadSingle;
}

export const uploadImage = (req, res, next) => {
  try {
    getUploadSingle()(req, res, next);
  } catch (error) {
    res.status(503).json({
      success: false,
      message: error.message,
    });
  }
};
