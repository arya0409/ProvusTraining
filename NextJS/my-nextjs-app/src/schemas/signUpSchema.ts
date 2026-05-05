import { z } from 'zod'
export const userNameValidation = z
    .string()
    .min(2, "UserName must be of minimum 2 characters!")
    .max(10, "UserName must be of maximum 20 characters")
    .regex(/^[a-zA-Z0-9]{3,16}$/, "userName must be alphanumeric with no special characters")

export const signUpSchema = z.object({
    userName: userNameValidation,
    email: z.string().email({ message: "invalid email address" }),
    password: z.string().min(8, { message: "Password must be of at least 8 charachters" }),
})