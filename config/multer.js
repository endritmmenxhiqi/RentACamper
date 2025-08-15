import multer from "multer";
import path from "path";
import fs from "fs";


const uploadDir = "upload/";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const cleanFileName = file.originalname.replace(/\s+/g, "_");
    cb(null, `${timestamp}-${path.basename(cleanFileName)}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  // Accept images up to 5MB, but warn if too large
  if (!extname || !mimetype) {
    cb(new Error("❌ Only images (jpeg, jpg, png) are allowed"));
  } else {
    cb(null, true);
  }
};

// Recommended: 1MB - 5MB for web images
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // max 2MB (your image 461KB is OK)
  },
});

export default upload;


export const uploadSingle = (fieldName) => upload.single(fieldName);
export const uploadMultiple = (fieldName, maxCount = 5) => upload.array(fieldName, maxCount);
