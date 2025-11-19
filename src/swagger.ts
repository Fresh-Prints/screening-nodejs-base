import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Favorites Analytics API',
            version: '1.0.0',
            description: 'API for managing user favorites and viewing analytics',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server',
            },
        ],
        components: {
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        name: { type: 'string' },
                        email: { type: 'string' },
                    },
                },
                Design: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        name: { type: 'string' },
                    },
                },
                FavoriteToggle: {
                    type: 'object',
                    required: ['userId', 'designId', 'action'],
                    properties: {
                        userId: { type: 'integer' },
                        designId: { type: 'integer' },
                        action: { type: 'string', enum: ['favorite', 'unfavorite'] },
                    },
                },
            },
        },
    },
    apis: ['./src/routes/*.ts'], // Path to the API docs
};

export const specs = swaggerJsdoc(options);
