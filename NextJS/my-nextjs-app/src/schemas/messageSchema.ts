import { boolean, z } from 'zod';
export const MessageSchema = z.object({
    content:z
    .string()
    .min(10,{message:"message must be at least of 10 characters"})
    .max(300,{message:"message length must be below 300 characters"})
})