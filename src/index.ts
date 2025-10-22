import express from 'express';
import { config } from './infrastructure/config/Config';

// Infrastructure
import { InMemoryTokenRepository } from './infrastructure/repositories/InMemoryTokenRepository';
import { ReprocessingApiClient } from './infrastructure/http/ReprocessingApiClient';
import { ReprocessingOrderProductionRepository } from './infrastructure/repositories/ReprocessingOrderProductionRepository';
import { AutoAuthService } from './infrastructure/services/AutoAuthService';

// Application
import { LoginUseCase } from './application/use-cases/LoginUseCase';
import { GetOrderProductionsUseCase } from './application/use-cases/GetOrderProductionsUseCase';
import { GetOrderProductionByIdUseCase } from './application/use-cases/GetOrderProductionByIdUseCase';

// Presentation
import { AuthController } from './presentation/controllers/AuthController';
import { OrderProductionController } from './presentation/controllers/OrderProductionController';
import { AuthRoutes } from './presentation/routes/AuthRoutes';
import { OrderProductionRoutes } from './presentation/routes/OrderProductionRoutes';
import { ErrorMiddleware } from './presentation/middleware/ErrorMiddleware';

// Dependency Injection
const tokenRepository = new InMemoryTokenRepository();
const apiClient = new ReprocessingApiClient();
const authService = new AutoAuthService(apiClient, tokenRepository);

const orderProductionRepository = new ReprocessingOrderProductionRepository(authService);

// Use Cases
const loginUseCase = new LoginUseCase(apiClient, tokenRepository);
const getOrderProductionsUseCase = new GetOrderProductionsUseCase(orderProductionRepository, tokenRepository);
const getOrderProductionByIdUseCase = new GetOrderProductionByIdUseCase(orderProductionRepository, tokenRepository);

// Controllers
const authController = new AuthController(loginUseCase);
const orderProductionController = new OrderProductionController(getOrderProductionsUseCase, getOrderProductionByIdUseCase);

// Routes
const authRoutes = new AuthRoutes(authController);
const orderProductionRoutes = new OrderProductionRoutes(orderProductionController);

// Express App
const app = express();

app.use(express.json());

// Routes - Login oculto, solo endpoints de datos expuestos
app.use('/api', orderProductionRoutes.getRouter());

// Error handling middleware
app.use(ErrorMiddleware.handle);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(config.port, () => {
  console.log(`🚀 Reprocessing Service running on port ${config.port}`);
  console.log(`📊 Health check available at http://localhost:${config.port}/health`);
});