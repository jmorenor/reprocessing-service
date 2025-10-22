import { OrderProductionRepository } from '../../domain/repositories/OrderProductionRepository';
import { TokenRepository } from '../../domain/repositories/TokenRepository';
import { OrderProduction } from '../../domain/entities/OrderProduction';
import { AuthenticationError, ExternalApiError, NotFoundError } from '../../domain/errors/DomainError';

export class GetOrderProductionByIdUseCase {
  constructor(
    private readonly orderProductionRepository: OrderProductionRepository,
    private readonly tokenRepository: TokenRepository
  ) {}

  async execute(id: number): Promise<OrderProduction> {
    const token = await this.tokenRepository.get();
    if (!token) {
      throw new AuthenticationError('No hay token de autenticación disponible');
    }

    if (this.tokenRepository.isExpired(token)) {
      throw new AuthenticationError('El token ha expirado');
    }

    try {
      const orderProduction = await this.orderProductionRepository.getById(id);
      if (!orderProduction) {
        throw new NotFoundError(`Orden de producción con ID ${id} no encontrada`);
      }
      return orderProduction;
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      throw new ExternalApiError('Error al obtener la orden de producción');
    }
  }
}