import { DataTypes, Model } from 'sequelize';
import sequelize from '../db/sequelize';


export class Product extends Model {
    public id!: number;
    public title!: string;
    public price!: number;
    public description?: string;
    public stock!: number;
}
//Definimos la tabla
Product.init({
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true, // ----> Autoincrementa
        primaryKey: true, // ----> Inditificador unico
    },
    title:{
        type: DataTypes.STRING,
        allowNull: false, // ----> No puede ser nulo, o dejar en blanco
    },
    price:{
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    description:{
        type: DataTypes.TEXT,
    },
    stock:{
        type: DataTypes.INTEGER,
        defaultValue: 0,
    }
},{
    sequelize,
    tableName: 'product', // ----> Indicamos el nombre de la tabla
    timestamps: true, // ----> Indicamos que queremos que se creen las columnas createdAt(fecha y hora de la creación) y updatedAt(fecha y hora de la actualización)
});
   