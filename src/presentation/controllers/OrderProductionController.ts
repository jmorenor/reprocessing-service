import { Request, Response } from 'express';
import { GetOrderProductionsUseCase } from '../../application/use-cases/GetOrderProductionsUseCase';
import { GetOrderProductionByIdUseCase } from '../../application/use-cases/GetOrderProductionByIdUseCase';
import { mapToOrderProductionFilters } from '../../application/dto/OrderProductionFiltersRequest';
import { DomainError } from '../../domain/errors/DomainError';

export class OrderProductionController {
  constructor(
    private readonly getOrderProductionsUseCase: GetOrderProductionsUseCase,
    private readonly getOrderProductionByIdUseCase: GetOrderProductionByIdUseCase
  ) {}

  async getOrderProductions(req: Request, res: Response): Promise<void> {
    try {
      const filters = mapToOrderProductionFilters(req.query);
      const orders = await this.getOrderProductionsUseCase.execute(filters);

      res.status(200).json({
        success: true,
        data: orders,
        message: 'Órdenes de producción obtenidas exitosamente'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  async getOrderProductionById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'ID inválido'
          }
        });
        return;
      }

      const order = await this.getOrderProductionByIdUseCase.execute(id);

      res.status(200).json({
        success: true,
        data: order,
        message: 'Orden de producción obtenida exitosamente'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  private handleError(error: unknown, res: Response): void {
    if (error instanceof DomainError) {
      const statusCode = this.getStatusCodeForDomainError(error);
      res.status(statusCode).json({
        success: false,
        error: {
          code: error.code,
          message: error.message
        }
      });
      return;
    }

    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }

  private getStatusCodeForDomainError(error: DomainError): number {
    switch (error.code) {
      case 'AUTHENTICATION_ERROR':
        return 401;
      case 'VALIDATION_ERROR':
        return 400;
      case 'NOT_FOUND_ERROR':
        return 404;
      case 'EXTERNAL_API_ERROR':
        return 502;
      default:
        return 500;
    }
  }
}