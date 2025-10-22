import { OrderProduction, OrderProductionFilters } from '../entities/OrderProduction';

export interface OrderProductionRepository {
  getAll(filters?: OrderProductionFilters): Promise<OrderProduction[]>;
  getById(id: number): Promise<OrderProduction | null>;
}