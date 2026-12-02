import swaggerJSDoc from 'swagger-jsdoc';
import { SwaggerUiOptions } from 'swagger-ui-express';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Gestión de Productos',
      version: '1.0.0',
      description: 'Documentación técnica del CRUD de productos para el proyecto Backend.',
    },
    servers: [
      {
        url: 'http://localhost:4005',
        description: 'Servidor local de desarrollo',
      },
    ],
    tags: [
      {
        name: 'Products',
        description: 'Operaciones CRUD y gestión de disponibilidad de productos',
      },
    ],
    components: {
      schemas: {
        Product: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'ID autogenerado del producto',
              example: 1,
            },
            name: {
              type: 'string',
              description: 'Nombre del producto',
              example: 'Monitor Curvo 27 pulgadas',
            },
            price: {
              type: 'number',
              description: 'Precio del producto',
              example: 300.50,
            },
            availability: {
              type: 'boolean',
              description: 'Estado de disponibilidad del producto',
              example: true,
            },
          },
        },
        ProductInput: {
          type: 'object',
          required: ['name', 'price'],
          properties: {
            name: {
              type: 'string',
              example: 'Teclado Mecánico RGB',
            },
            price: {
              type: 'number',
              example: 85.50,
            },
            availability: {
              type: 'boolean',
              example: true,
            },
          },
        },
        ProductAvailability: {
          type: 'object',
          required: ['availability'],
          properties: {
            availability: {
              type: 'boolean',
              example: false,
            },
          },
        },
      },
    },
  },
  apis: ['./src/router.ts'],
};

const swaggerSpec = swaggerJSDoc(options);

export const swaggerUiOptions: SwaggerUiOptions = {
  customSiteTitle: 'Documentación REST API - Productos',
};

export default swaggerSpec;