import {Router} from "express"
import { verifyJwt } from "../middleware/auth.middle.js"
import {registerUser,loginUser,changepassword,logOut,getCurrentUser} from "../controllers/user.controoler.js"


const router = Router()
router.route("/register").post(registerUser)
router.route("/login").post(loginUser);
router.route("/logout").post(verifyJwt,logOut);
router.route("/changePassword").post(verifyJwt,changepassword);
router.route("/get-current-user").get(verifyJwt,getCurrentUser)

export default router;