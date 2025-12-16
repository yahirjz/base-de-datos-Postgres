// PUNTO DE ENTRADA DEL SERVIDOR

//conectamos a la base de datos
import sequelize from "./db/sequelize";
import app from "./app";

//configuramos variables de entorno
import { env } from "./config/env";

//impotamos modelos obligatorios!!
import './models/product.model';

(async () =>{
    try{
        await sequelize.authenticate();
        await sequelize.sync(); // crea las tablas si no existen
        console.log('Tablas creadas correctamente')

        app.listen(3000, () => {
            console.log('Servidor corriendo en el puerto http://localhost:3000');
        });
    }catch(error){
        console.error('Error al conectar a la base de datos:', error);
    }
})();

// NOTA: La importacion de la tabla tiene que ser antes de async, sino no se crea la tabla 

