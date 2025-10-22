import dotenv from 'dotenv';

// Cargar variables de entorno desde .env
dotenv.config();

export interface AppConfig {
  port: number;
  credentials: {
    username: string;
    password: string;
  };
  externalApi: {
    baseUrl: string;
    loginEndpoint: string;
    ordersEndpoint: string;
    orderByIdEndpoint: string;
  };
  tokenRefresh: {
    bufferTimeMinutes: number; // Tiempo antes de expiración para renovar token
  };
}

export const config: AppConfig = {
  port: parseInt(process.env.PORT || '3000', 10),
  credentials: {
    username: process.env.USER_API_ODOO || '',
    password: process.env.PASS_API_ODOO || '',
  },
  externalApi: {
    baseUrl: process.env.EXTERNAL_API_BASE_URL || 'http://localhost:8000/api/v1/reprocessing',
    loginEndpoint: '/authenticate/login',
    ordersEndpoint: '/orders/production',
    orderByIdEndpoint: '/order/production',
  },
  tokenRefresh: {
    bufferTimeMinutes: 5, // Renovar token 5 minutos antes de expirar
  },
};