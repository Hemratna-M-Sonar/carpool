import express from 'express';
import {register, login, logout} from "../controllers/authController.js";
import {registerValidation, loginValidation} from "../middlewares/validators.js";
import authenticate from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.get("/logout", logout);

// Protected route
router.get('/profile', authenticate, (req, res) => {
    res.json({message: "Welcome", userId: req.user.id});
});

export default router;

