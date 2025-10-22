import { Request, Response } from 'express';
import { LoginUseCase } from '../../application/use-cases/LoginUseCase';
import { mapToLoginPayload } from '../../application/dto/LoginRequest';
import { DomainError } from '../../domain/errors/DomainError';

export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

  async login(req: Request, res: Response): Promise<void> {
    try {
      const payload = mapToLoginPayload(req.body);
      const token = await this.loginUseCase.execute(payload);

      res.status(200).json({
        success: true,
        data: token,
        message: 'Login exitoso'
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
      default:
        return 500;
    }
  }
}