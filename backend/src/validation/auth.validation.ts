import Joi from "joi";

export const registerSchema=Joi.object({
    userName:Joi.string().trim().min(3).required().messages({
        "string.empty":"User name cannot be empty",
        "string.min":"User name must have atleast 3 letters",
        "any.required":"User name is a required field"
    }),
    password:Joi.string().min(6).required().messages({
        "string.empty":"Password is a required field",
        "string.min":"Password must have atleast 6 charecters",
        "any.required":"Password is a required field"
    }),
    role:Joi.string().valid("manager","supplier").required()
})

export const loginSchema=Joi.object({
     userName:Joi.string().trim().min(3).required().messages({
        "string.empty":"User name cannot be empty",
        "string.min":"User name must have atleast 3 letters",
        "any.required":"User name is a required field"
    }),
    password:Joi.string().min(6).required().messages({
        "string.empty":"Password is a required field",
        "string.min":"Password must have atleast 6 charecters",
        "any.required":"Password is a required field"
    })
})