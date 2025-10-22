import axios, { AxiosInstance } from 'axios';
import { Token, LoginPayload } from '../../domain/entities/Token';
import { OrderProduction, OrderProductionFilters } from '../../domain/entities/OrderProduction';
import { AuthenticationError, ExternalApiError } from '../../domain/errors/DomainError';
import { config } from '../config/Config';

export class ReprocessingApiClient {
  private readonly httpClient: AxiosInstance;

  constructor() {
    this.httpClient = axios.create({
      baseURL: config.externalApi.baseUrl,
      timeout: 10000,
    });
  }

  async login(payload: LoginPayload): Promise<Token> {
    try {
      const response = await this.httpClient.post<Token>(
        config.externalApi.loginEndpoint,
        payload
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401 || error.response?.status === 422) {
        throw new AuthenticationError('Credenciales inválidas');
      }
      throw new ExternalApiError('Error en la API de login');
    }
  }

  async getOrderProductions(token: string, filters?: OrderProductionFilters): Promise<OrderProduction[]> {
    try {
      const params = new URLSearchParams();

      if (filters?.material_code) params.append('material_code', filters.material_code);
      if (filters?.order) params.append('order', filters.order);
      if (filters?.customer_id) params.append('customer_id', filters.customer_id.toString());
      if (filters?.limit) params.append('limit', filters.limit.toString());
      if (filters?.offset) params.append('offset', filters.offset.toString());

      const response = await this.httpClient.get<OrderProduction[]>(
        `${config.externalApi.ordersEndpoint}?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new AuthenticationError('Token inválido o expirado');
      }
      throw new ExternalApiError('Error al obtener órdenes de producción');
    }
  }

  async getOrderProductionById(token: string, id: number): Promise<OrderProduction> {
    try {
      const response = await this.httpClient.get<OrderProduction>(
        `${config.externalApi.orderByIdEndpoint}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new AuthenticationError('Token inválido o expirado');
      }
      if (error.response?.status === 404) {
        return null as any; // El caso de uso manejará el null
      }
      throw new ExternalApiError('Error al obtener orden de producción por ID');
    }
  }
}