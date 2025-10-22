import { OrderProductionFilters } from '../../domain/entities/OrderProduction';

export interface OrderProductionFiltersRequest {
  material_code?: string;
  order?: string;
  customer_id?: string;
  limit?: string;
  offset?: string;
}

export const mapToOrderProductionFilters = (request: OrderProductionFiltersRequest): OrderProductionFilters => ({
  material_code: request.material_code,
  order: request.order,
  customer_id: request.customer_id ? parseInt(request.customer_id, 10) : undefined,
  limit: request.limit ? parseInt(request.limit, 10) : undefined,
  offset: request.offset ? parseInt(request.offset, 10) : undefined,
});