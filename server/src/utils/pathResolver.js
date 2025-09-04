
import path from "path"
import { fileURLToPath } from "url";
const resolvePath = () => {
  const __filename = fileURLToPath(import.meta.url);  
  const __dirname = path.dirname(__filename);
  return path.resolve(__dirname, "../..", process.env.PUBLIC_FOLDER_BASE);
};

export default resolvePath;