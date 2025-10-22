import { LoginUseCase } from '../../../../src/application/use-cases/LoginUseCase';
import { TokenRepository } from '../../../../src/domain/repositories/TokenRepository';
import { AuthenticationError } from '../../../../src/domain/errors/DomainError';
import { LoginPayload, Token } from '../../../../src/domain/entities/Token';

describe('LoginUseCase', () => {
  let mockAuthService: { login: jest.Mock };
  let mockTokenRepository: jest.Mocked<TokenRepository>;
  let loginUseCase: LoginUseCase;

  beforeEach(() => {
    mockAuthService = {
      login: jest.fn()
    };
    mockTokenRepository = {
      save: jest.fn(),
      get: jest.fn(),
      delete: jest.fn(),
      isExpired: jest.fn()
    };
    loginUseCase = new LoginUseCase(mockAuthService, mockTokenRepository);
  });

  describe('execute', () => {
    it('should login successfully and save token', async () => {
      const payload: LoginPayload = {
        login: 'testuser',
        password: 'testpass'
      };

      const expectedToken: Token = {
        token: 'jwt-token',
        iat: 1234567890,
        exp: 1234567900,
        login: 'testuser'
      };

      mockAuthService.login.mockResolvedValue(expectedToken);
      mockTokenRepository.save.mockResolvedValue();

      const result = await loginUseCase.execute(payload);

      expect(mockAuthService.login).toHaveBeenCalledWith(payload);
      expect(mockTokenRepository.save).toHaveBeenCalledWith(expectedToken);
      expect(result).toEqual(expectedToken);
    });

    it('should throw AuthenticationError when login fails', async () => {
      const payload: LoginPayload = {
        login: 'testuser',
        password: 'wrongpass'
      };

      mockAuthService.login.mockRejectedValue(new AuthenticationError('Invalid credentials'));

      await expect(loginUseCase.execute(payload)).rejects.toThrow(AuthenticationError);
      expect(mockTokenRepository.save).not.toHaveBeenCalled();
    });

    it('should throw ExternalApiError when auth service fails', async () => {
      const payload: LoginPayload = {
        login: 'testuser',
        password: 'testpass'
      };

      mockAuthService.login.mockRejectedValue(new Error('Network error'));

      await expect(loginUseCase.execute(payload)).rejects.toThrow('Error al autenticar con la API externa');
      expect(mockTokenRepository.save).not.toHaveBeenCalled();
    });
  });
});