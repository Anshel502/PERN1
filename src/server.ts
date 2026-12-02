import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec, { swaggerUiOptions } from "./config/swagger";
import router from "./router";
import db from "./config/db";

async function conectDb() {
    try {
        await db.authenticate();
        db.sync();
        console.log("Conexion a base de datos exitosa");
    } catch (error) {
        console.log(error);
        console.log("Se registro un error en la conexion");
    }
}
conectDb();

const server = express();
server.use(express.json());
server.use("/api", router);

// Interfaz web de Swagger
server.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

// Ruta para descargar el archivo swagger.json
server.get("/swagger.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
});

export default server;