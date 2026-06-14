import {signUpSchema, loginSchema} from "../Schemas/authSchemas.js";

export const signupValidation = (req, res, next) => {
    const {error} = signUpSchema.validate(req.body);   
    if (error) {
        return res.status(400).json({message: "Bad request", error});
    } 
    next(); 
}

export const loginValidation = (req, res, next) => {
    const {error} = loginSchema.validate(req.body);
    if (error) {
        return res.status(400).json({message: "Bad request", error});
    }
    next();
}