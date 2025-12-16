import { Request, Response } from "express";
import { Product } from "../models/product.model";

// Create Product
export const createProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    }
    catch(error){
        console.error(error); // <--- Loguear el error para verlo en la terminal
        res.status(400).json({message: 'Error al crear el producto', error}); 
    }
};

//Read Product
export const  getAllProducts = async (_: Request, res: Response) =>{
    const products = await Product.findAll();
    res.status(200).json(products); //devuelve todos los productos
}

//Read One Product (ID)
export const getProductById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if(!product){
        return res.status(404).json({message: 'Producto no encontrado'});
    }
    res.status(200).json(product); //devuelve el producto
}

//Update product
export const updateProduct = async (req: Request, res: Response) => {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if(!product){
        return res.status(404).json({message: 'Producto no encontrado'});
    }
    await product.update(req.body); //actualiza el producto
    res.status(200).json(product);
}

//Delete product    
export const deleteProduct = async (req: Request, res: Response) => {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if(!product){
        return res.status(404).json({message: 'Producto no encontrado'});
    }
    await product.destroy(); //borra el producto
    res.status(200).json({message: 'Producto eliminado correctamente'});
}

