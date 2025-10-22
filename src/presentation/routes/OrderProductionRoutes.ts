import { Router } from 'express';
import { OrderProductionController } from '../controllers/OrderProductionController';

export class OrderProductionRoutes {
  constructor(private readonly orderProductionController: OrderProductionController) {}

  getRouter(): Router {
    const router = Router();

    router.get('/orders/production', this.orderProductionController.getOrderProductions.bind(this.orderProductionController));
    router.get('/order/production/:id', this.orderProductionController.getOrderProductionById.bind(this.orderProductionController));

    return router;
  }
}