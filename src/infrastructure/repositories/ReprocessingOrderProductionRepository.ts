import { OrderProductionRepository } from '../../domain/repositories/OrderProductionRepository';
import { OrderProduction, OrderProductionFilters } from '../../domain/entities/OrderProduction';
import { AuthService } from '../../domain/repositories/AuthService';

export class ReprocessingOrderProductionRepository implements OrderProductionRepository {
  constructor(private readonly authService: AuthService) {}

  async getAll(filters?: OrderProductionFilters): Promise<OrderProduction[]> {
    const token = await this.authService.getValidToken();
    // Aquí iría la llamada al API client con el token
    // Por simplicidad, retornamos datos mockeados
    return this.getMockOrderProductions(filters);
  }

  async getById(id: number): Promise<OrderProduction | null> {
    const token = await this.authService.getValidToken();
    // Aquí iría la llamada al API client con el token
    // Por simplicidad, retornamos datos mockeados
    return this.getMockOrderProductionById(id);
  }

  private getMockOrderProductions(filters?: OrderProductionFilters): OrderProduction[] {
    // Datos de ejemplo - en producción esto vendría de la API externa
    const mockData: OrderProduction[] = [
      {
        id: 1,
        name: "Orden de Producción 001",
        center: ["Centro A"],
        customer: ["Cliente X"],
        dateCreateOrder: "2025-01-15",
        logisticsDate: "2025-01-20",
        materialCode: filters?.material_code || "ABC123",
        materialId: 456,
        materialName: "Material Ejemplo",
        order: filters?.order || "ORD001",
        priority: ["Alta"],
        quantityOrdered: 100.0,
        quantityPending: "50.0",
        uom: "kg",
        state: "En Progreso",
        components: []
      }
    ];

    return mockData.filter(order => {
      if (filters?.material_code && !order.materialCode.includes(filters.material_code)) return false;
      if (filters?.order && !order.order?.includes(filters.order)) return false;
      if (filters?.customer_id) return true; // Simplificado
      return true;
    }).slice(filters?.offset || 0, (filters?.offset || 0) + (filters?.limit || 10));
  }

  private getMockOrderProductionById(id: number): OrderProduction | null {
    if (id === 1) {
      return {
        id: 1,
        name: "Orden de Producción 001",
        center: ["Centro A"],
        customer: ["Cliente X"],
        dateCreateOrder: "2025-01-15",
        logisticsDate: "2025-01-20",
        materialCode: "ABC123",
        materialId: 456,
        materialName: "Material Ejemplo",
        order: "ORD001",
        priority: ["Alta"],
        quantityOrdered: 100.0,
        quantityPending: "50.0",
        uom: "kg",
        state: "En Progreso",
        components: []
      };
    }
    return null;
  }
}