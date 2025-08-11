import { body } from "express-validator";

export const registerValidation = [
    body('name').notEmpty().withMessage("Name is required"),
    body('email').isEmail().withMessage("Enter a valid email"),
    body('password').isLength({min:4}).withMessage("Password must be at least 4 characters")
];

export const loginValidation = [
    body('email').isEmail().withMessage("Enter a valid email"),
    body('password').notEmpty().withMessage("Password is required")
];