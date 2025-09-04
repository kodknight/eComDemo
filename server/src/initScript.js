import userService from "./services/user.js";
import dotenv from "dotenv";
import Role from "./utils/enums/Roles.js";
import MongoDB from "./data/dbs/mongoDB.js";

dotenv.config({ path: [".env.dev", ".env"] });
const mongoDB=new MongoDB()
await mongoDB.connectDB()
dotenv.config(".env.dev");
const initDb = async () => {
  await userService.create(
    process.env.DB_ADMIN_NAME,
    process.env.DB_ADMIN_EMAIL,
    process.env.DB_ADMIN_PASSWORD,
    Role.ADMIN
  );
};


initDb().then((res)=>{
    console.log(res);
})