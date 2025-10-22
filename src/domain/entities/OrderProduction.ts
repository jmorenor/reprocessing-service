export interface ComponentsOrderProductionModel {
  id: number;
  demandQty: number;
  locationOriginName: string | null;
  locationOriginId: number | null;
  materialCode: string;
  materialName: string;
  quantityToConsume: number;
  uom: string | null;
}

export interface OrderProduction {
  id: number;
  name: string;
  center: (number | string)[] | null;
  customer: (number | string)[] | null;
  dateCreateOrder: string | null;
  logisticsDate: string | null;
  materialCode: string;
  materialId: number;
  materialName: string;
  order: string | null;
  priority: string[] | null;
  quantityOrdered: number;
  quantityPending: string | null;
  uom: string | null;
  state: string;
  components: ComponentsOrderProductionModel[];
}

export interface OrderProductionFilters {
  material_code?: string;
  order?: string;
  customer_id?: number;
  limit?: number;
  offset?: number;
}