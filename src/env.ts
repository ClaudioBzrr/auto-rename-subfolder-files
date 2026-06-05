import z from 'zod'
import dotenv from 'dotenv'

dotenv.config()

const envSchema = z.object({
    INPUT_PATH: z.string(),
    IGNORE_FOLDERS: z.string().transform(value => value.split(",")),
    PREFIX: z.string(),
})

export const env = envSchema.parse(process.env)