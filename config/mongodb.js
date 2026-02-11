import dotenvCofig from "dotenv";
dotenvCofig.config({ quiet: true });

export default {
  database_url: process.env.DATABASE_URL,
  port: process.env.PORT || 3000,
  offline_db_url: process.env.OFFLINE_DATABASE_URL,
};
