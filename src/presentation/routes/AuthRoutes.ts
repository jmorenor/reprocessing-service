import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';

export class AuthRoutes {
  constructor(private readonly authController: AuthController) {}

  getRouter(): Router {
    const router = Router();

    router.post('/login', this.authController.login.bind(this.authController));

    return router;
  }
}