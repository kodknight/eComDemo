import multer from "multer";
import dotenv from "dotenv";
dotenv.config({ path: [".env.dev", ".env"] });
const uploader = multer({ dest: `./${process.env.PUBLIC_FOLDER_BASE}/${process.env.UPLOADS_PUBLIC_FOLDER_PATH}` });

export default uploader;
