import { OrderProductionRepository } from '../../domain/repositories/OrderProductionRepository';
import { TokenRepository } from '../../domain/repositories/TokenRepository';
import { OrderProduction, OrderProductionFilters } from '../../domain/entities/OrderProduction';
import { AuthenticationError, ExternalApiError } from '../../domain/errors/DomainError';

export class GetOrderProductionsUseCase {
  constructor(
    private readonly orderProductionRepository: OrderProductionRepository,
    private readonly tokenRepository: TokenRepository
  ) {}

  async execute(filters?: OrderProductionFilters): Promise<OrderProduction[]> {
    const token = await this.tokenRepository.get();
    if (!token) {
      throw new AuthenticationError('No hay token de autenticación disponible');
    }

    if (this.tokenRepository.isExpired(token)) {
      throw new AuthenticationError('El token ha expirado');
    }

    try {
      return await this.orderProductionRepository.getAll(filters);
    } catch (error) {
      throw new ExternalApiError('Error al obtener las órdenes de producción');
    }
  }
}