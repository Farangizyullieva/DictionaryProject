
import {config} from 'dotenv'
config()

export const env = {
    PORT : Number(process.env.PORT),
    DB_URL : String(process.env.DATABASE_URL),

    TOKEN: {
    ACCESS_KEY: String(process.env.ACCESS_TOKEN_KEY),
    ACCESS_TIME: String(process.env.ACCESS_TOKEN_TIME),
    REFRESH_KEY: String(process.env.REFRESH_TOKEN_KEY),
    REFRESH_TIME: String(process.env.REFRESH_TOKEN_TIME),
  },
}