import dotenv from 'dotenv';

dotenv.config();

export const env = {
  dbName: process.env.DB_NAME as string,
  dbUser: process.env.DB_USER as string,
  dbPassword: process.env.DB_PASSWORD as string,
  dbHost: process.env.DB_HOST as string,
  dbDialect: process.env.DB_DIALECT as any,
  port: process.env.PORT || 3000,
};