import express from "express";
import {loginManager, signupManager, deleteAccount} from "../Controllers/authController.js";
import {signupValidation, loginValidation} from "../middleware/authValidation.js";

const router = express.Router();

router.get("/", (req, res) => {
    res.send("api/auth");
});
router.post("/signup", signupValidation, signupManager);
router.post("/login", loginValidation, loginManager);
router.delete("/:id", deleteAccount);

export default router;
