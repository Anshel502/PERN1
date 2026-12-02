import Product from "../models/Product.model";
import { Request, Response } from "express";
import { body, validationResult } from "express-validator";

// 1. GetAllProducts (GET /api/products)
export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order: [['id', 'ASC']]
        });
        res.status(200).json({ data: products });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Hubo un error al obtener los productos" });
    }
}

// 2. GetAProduct (GET /api/products/:id)
export const getProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.status(200).json({ data: product });
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: "ID de producto no válido" });
    }
}

// 3. PostProducto (POST /api/products)
export const createProduct = async (req: Request, res: Response) => {
    await body("name")
        .notEmpty().withMessage("El nombre del producto es obligatorio").run(req);

    await body("price")
        .notEmpty().withMessage("El precio es obligatorio")
        .isNumeric().withMessage("El precio debe ser un número")
        .custom(value => value > 0).withMessage("El precio debe ser mayor a 0").run(req);

    await body("availability")
        .optional()
        .isBoolean().withMessage("availability debe ser true o false").run(req);

    let errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const product = await Product.create(req.body);
        res.status(201).json({ data: product });
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: "No se pudo crear el producto" });
    }
}

// 4. PutProduct (PUT /api/products/:id)
export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        await body("name")
            .notEmpty().withMessage("El nombre del producto es obligatorio").run(req);

        await body("price")
            .notEmpty().withMessage("El precio es obligatorio")
            .isNumeric().withMessage("El precio debe ser un número")
            .custom(value => value > 0).withMessage("El precio debe ser mayor a 0").run(req);

        let errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        await product.update(req.body);
        res.status(200).json({ data: product });
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: "Hubo un error al actualizar el producto" });
    }
}

// 5. PatchAvailabilityProduct (PATCH /api/products/:id)
export const updateAvailability = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        if (typeof req.body.availability !== "boolean") {
            return res.status(400).json({ error: "El campo availability es obligatorio y debe ser booleano (true o false)" });
        }

        product.availability = req.body.availability;
        await product.save();

        res.status(200).json({ data: product });
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: "Hubo un error al actualizar la disponibilidad" });
    }
}