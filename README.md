# Guía de Estudio: Backend con Node.js, Express y Sequelize

Esta guía explica paso a paso la arquitectura que hemos construido, desde la conexión con la base de datos hasta la creación de productos mediante Postman.

---

## 1. Arquitectura del Proyecto (MVC)

Hemos organizado el código siguiendo una estructura lógica para que sea fácil de mantener.

- **`src/db`**: Conexión a la base de datos.
- **`src/models`**: Definición de las tablas (Esquema).
- **`src/controllers`**: Lógica de negocio (¿Qué hago con los datos?).
- **`src/routes`**: Rutas de la API (Direcciones URL).
- **`src/app.ts`**: Configuración de la aplicación Express.
- **`src/server.ts`**: Punto de entrada que arranca el servidor.

---

## 2. Conexión a la Base de Datos (`src/db/sequelize.ts`)

Aquí es donde "enchufamos" nuestra aplicación a Neon (PostgreSQL).

```typescript
// Importamos Sequelize (el intermediario)
import { Sequelize } from "sequelize";

// Creamos la conexión usando los datos de Neon
const sequelize = new Sequelize("nombre_db", "usuario", "password", {
  host: "servidor-neon.aws.com",
  dialect: "postgres", // Importante: Le decimos que hablamos 'postgres'
  // ... opciones SSL para seguridad
});

export default sequelize;
```

> **Nota:** Tuvimos que instalar `pg` y `pg-hstore` porque Sequelize necesita estos "drivers" para saber hablar con Postgres.

---

## 3. El Modelo: Creando la Tabla (`src/models/product.model.ts`)

En lugar de escribir SQL (`CREATE TABLE...`), usamos una Clase de TypeScript.

```typescript
export class Product extends Model { ... }

Product.init({
    // Definimos las columnas
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false }, // Obligatorio
    price: { type: DataTypes.FLOAT, allowNull: false },
    // ...
}, {
    sequelize, // Usamos la conexión
    tableName: 'product' // Nombre real en la BD
});
```

- **`allowNull: false`**: Significa que es obligatorio. Si mandas un dato vacío, fallará (como nos pasó con "titel" vs "title").

---

## 4. El Servidor y la Sincronización (`src/server.ts`)

Este es el archivo jefe. Su trabajo es conectar todo y encender la luz.

1.  **`sequelize.authenticate()`**: Revisa si la contraseña es correcta.
2.  **`sequelize.sync()`**: **¡CRUCIAL!** Revisa tus modelos y, si no existen las tablas en la base de datos, las crea automáticamente.
3.  **`app.listen(...)`**: Abre el puerto 3000 para recibir peticiones.

---

## 5. Rutas y Controladores

Aquí definimos cómo interactúa el usuario con el servidor.

**El Controlador (`src/controllers/products.controller.ts`)**
Es el cerebro. Recibe la petición (`req`) y decide qué responder (`res`).

```typescript
export const createProduct = async (req: Request, res: Response) => {
  try {
    // req.body trae el JSON que enviaste desde Postman
    const product = await Product.create(req.body);
    res.status(201).json(product); // 201 = Creado
  } catch (error) {
    // Si falló (ej. "title" no existe), avisamos aquí
    res.status(400).json({ message: "Error", error });
  }
};
```

**Las Rutas (`src/routes/product.routes.ts`)**
Es el mapa. Dice qué controlador usar para cada URL.

```typescript
router.post("/", createProduct); // Si llega un POST a la raíz, usa createProduct
```

---

## 6. La Aplicación Integradora (`src/app.ts`)

Aquí unimos las rutas al servidor principal usando un "prefijo".

```typescript
// Todo lo que venga de productRoutes tendra el prefijo '/products'
app.use("/products", productRoutes);
```

Por eso la URL final es: **`/products` + `/` = `/products`**.

---

## 7. Integración con Postman (Paso a Paso)

Para probar que todo funciona, usamos Postman como si fuera un usuario o el Frontend.

1.  **Método**: Selecciona **POST** (porque queremos crear).
2.  **URL**: Escribe `http://localhost:3000/products`.
3.  **Body**:
    - Ve a la pestaña `Body`.
    - Selecciona `raw`.
    - En el menú desplegable (que suele decir Text), elige **JSON**.
4.  **JSON (Datos)**:
    ```json
    {
      "title": "Monitor Gamer",
      "price": 5000,
      "stock": 10,
      "description": "4k 144hz"
    }
    ```
5.  **Enviar**: Al dar click en **Send**, tu JSON viaja por -> `app` -> `routes` -> `controller` -> `model` -> `Neon DB`.

Si todo sale bien, el servidor responde con el Producto creado y su nuevo `id`.
