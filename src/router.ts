import { Router } from "express";
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    updateAvailability
} from "./handlers/product";
import { createVacante, updateVacante } from "./handlers/vacante";

const router = Router();

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: GetAllProducts - Obtener listado completo de productos
 *     description: Retorna un arreglo con todos los productos registrados en la base de datos.
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Listado de productos obtenido exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get("/products", getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: GetAProduct - Obtener detalle de un producto por ID
 *     description: Busca y devuelve la información de un único producto mediante su identificador.
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numérico del producto a consultar
 *     responses:
 *       200:
 *         description: Producto encontrado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Producto no encontrado.
 */
router.get("/products/:id", getProductById);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: PostProducto - Crear un nuevo producto
 *     description: Registra un nuevo producto en el sistema con los datos enviados en el cuerpo de la petición.
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Producto creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Datos inválidos o campos obligatorios faltantes.
 */
router.post("/products", createProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: PutProduct - Actualizar todos los datos de un producto existente
 *     description: Reemplaza por completo la información de un producto existente según su ID.
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numérico del producto a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Datos de entrada incorrectos.
 *       404:
 *         description: Producto no encontrado.
 */
router.put("/products/:id", updateProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: PatchAvailabilityProduct - Cambiar únicamente el estado de disponibilidad
 *     description: Actualiza exclusivamente el campo booleano availability de un producto específico.
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numérico del producto a modificar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductAvailability'
 *     responses:
 *       200:
 *         description: Disponibilidad actualizada exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: El campo availability debe ser booleano.
 *       404:
 *         description: Producto no encontrado.
 */
router.patch("/products/:id", updateAvailability);

// Rutas existentes de Vacantes (intactas)
router.post("/vacantes", createVacante);
router.put("/vacantes/:id", updateVacante);

export default router;