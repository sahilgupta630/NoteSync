import Joi from "joi";

export const usernameValidation = Joi
    .string()
    .min(3)
    .max(100)
    .regex(/^[a-zA-Z0-9_]+$/)
    .required()

export const emailValidation = Joi
    .string().
    email().
    required();

export const passwordValidation = Joi
    .string()
    .min(6)
    .max(100)
    .required();

export const signUpSchema = Joi.object(
    {
        username: usernameValidation,
        email: emailValidation,
        password: passwordValidation,
    },
);

export const loginSchema = Joi.object(
    {
        email: emailValidation,
        password: passwordValidation,
    },
);