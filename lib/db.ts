import { neon } from "@neondatabase/serverless";

if(!process.env.DATABASE_URI){
    throw new Error('DB URL NOT SET')
}

export const sql = neon(process.env.DATABASE_URI)