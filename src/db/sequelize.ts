import { Sequelize } from 'sequelize';
import { env } from '../config/env';

const sequelize = new Sequelize(env.dbName, env.dbUser, env.dbPassword, {
  host: env.dbHost,
  dialect: env.dbDialect,
  logging: false, // Opcional: Para que no llene la consola de SQL
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

// ---- COMPROBACIÓN DE LA CONEXIÓN ---- 
// (async ()=> {
//   try{
//     await sequelize.authenticate();
//     console.log('Connection has been established successfully,')
//   }catch(error){
//     console.error('Unable to connect  to the database:', error);
//   }
// })()

export default sequelize;
