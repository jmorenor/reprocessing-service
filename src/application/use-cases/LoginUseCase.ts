import { TokenRepository } from '../../domain/repositories/TokenRepository';
import { AuthenticationError, ExternalApiError } from '../../domain/errors/DomainError';
import { LoginPayload, Token } from '../../domain/entities/Token';

export interface AuthService {
  login(payload: LoginPayload): Promise<Token>;
}

export class LoginUseCase {
  constructor(
    private readonly authService: AuthService,
    private readonly tokenRepository: TokenRepository
  ) {}

  async execute(payload: LoginPayload): Promise<Token> {
    try {
      const token = await this.authService.login(payload);
      await this.tokenRepository.save(token);
      return token;
    } catch (error) {
      if (error instanceof AuthenticationError) {
        throw error;
      }
      throw new ExternalApiError('Error al autenticar con la API externa');
    }
  }
}