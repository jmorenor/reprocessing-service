import { Request, Response } from 'express';
import { AuthController } from '../../../../src/presentation/controllers/AuthController';
import { LoginUseCase } from '../../../../src/application/use-cases/LoginUseCase';
import { AuthenticationError } from '../../../../src/domain/errors/DomainError';
import { Token } from '../../../../src/domain/entities/Token';

describe('AuthController', () => {
  let mockLoginUseCase: jest.Mocked<LoginUseCase>;
  let authController: AuthController;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let jsonSpy: jest.SpyInstance;
  let statusSpy: jest.SpyInstance;

  beforeEach(() => {
    mockLoginUseCase = {
      execute: jest.fn()
    } as any;

    authController = new AuthController(mockLoginUseCase);

    jsonSpy = jest.fn();
    statusSpy = jest.fn().mockReturnValue({ json: jsonSpy });

    mockResponse = {
      status: statusSpy as any,
      json: jsonSpy as any
    };
  });

  describe('login', () => {
    it('should login successfully and return token', async () => {
      const loginRequest = {
        login: 'testuser',
        password: 'testpass'
      };

      const expectedToken: Token = {
        token: 'jwt-token',
        iat: 1234567890,
        exp: 1234567900,
        login: 'testuser'
      };

      mockRequest = {
        body: loginRequest
      };

      mockLoginUseCase.execute.mockResolvedValue(expectedToken);

      await authController.login(mockRequest as Request, mockResponse as Response);

      expect(mockLoginUseCase.execute).toHaveBeenCalledWith(loginRequest);
      expect(statusSpy).toHaveBeenCalledWith(200);
      expect(jsonSpy).toHaveBeenCalledWith({
        success: true,
        data: expectedToken,
        message: 'Login exitoso'
      });
    });

    it('should handle authentication error', async () => {
      mockRequest = {
        body: {
          login: 'testuser',
          password: 'wrongpass'
        }
      };

      mockLoginUseCase.execute.mockRejectedValue(new AuthenticationError('Invalid credentials'));

      await authController.login(mockRequest as Request, mockResponse as Response);

      expect(statusSpy).toHaveBeenCalledWith(401);
      expect(jsonSpy).toHaveBeenCalledWith({
        success: false,
        error: {
          code: 'AUTHENTICATION_ERROR',
          message: 'Invalid credentials'
        }
      });
    });

    it('should handle unexpected errors', async () => {
      mockRequest = {
        body: {
          login: 'testuser',
          password: 'testpass'
        }
      };

      mockLoginUseCase.execute.mockRejectedValue(new Error('Unexpected error'));

      await authController.login(mockRequest as Request, mockResponse as Response);

      expect(statusSpy).toHaveBeenCalledWith(500);
      expect(jsonSpy).toHaveBeenCalledWith({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Error interno del servidor'
        }
      });
    });
  });
});