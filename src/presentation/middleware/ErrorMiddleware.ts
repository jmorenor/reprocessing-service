import { Request, Response, NextFunction } from 'express';
import { DomainError } from '../../domain/errors/DomainError';

export class ErrorMiddleware {
  static handle(error: Error, req: Request, res: Response, next: NextFunction): void {
    if (error instanceof DomainError) {
      const statusCode = ErrorMiddleware.getStatusCodeForDomainError(error);
      res.status(statusCode).json({
        success: false,
        error: {
          code: error.code,
          message: error.message
        }
      });
      return;
    }

    console.error('Unhandled error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }

  private static getStatusCodeForDomainError(error: DomainError): number {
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