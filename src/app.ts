import express from 'express';
import productRoutes from './routes/product.routes'; // Importar las rutas de productos
const app = express();
app.use(express.json());
app.use('/products', productRoutes); // Usar las rutas de productos
export default app;