import { AuthService } from '../../domain/repositories/AuthService';
import { TokenRepository } from '../../domain/repositories/TokenRepository';
import { Token, LoginPayload } from '../../domain/entities/Token';
import { ReprocessingApiClient } from '../http/ReprocessingApiClient';
import { config } from '../config/Config';
import { AuthenticationError } from '../../domain/errors/DomainError';

export class AutoAuthService implements AuthService {
  constructor(
    private readonly apiClient: ReprocessingApiClient,
    private readonly tokenRepository: TokenRepository
  ) {}

  async login(payload: LoginPayload): Promise<Token> {
    return this.apiClient.login(payload);
  }

  async getValidToken(): Promise<string> {
    // Verificar si hay token almacenado
    let token = await this.tokenRepository.get();

    // Si no hay token o está próximo a expirar, renovar
    if (!token || this.shouldRefreshToken(token)) {
      await this.refreshTokenIfNeeded();
      token = await this.tokenRepository.get();

      if (!token) {
        throw new AuthenticationError('No se pudo obtener un token válido');
      }
    }

    return token.token;
  }

  async refreshTokenIfNeeded(): Promise<void> {
    try {
      const payload: LoginPayload = {
        login: config.credentials.username,
        password: config.credentials.password,
      };

      if (!payload.login || !payload.password) {
        throw new AuthenticationError('Credenciales no configuradas en variables de entorno');
      }

      const newToken = await this.apiClient.login(payload);
      await this.tokenRepository.save(newToken);
    } catch (error) {
      throw new AuthenticationError('Error al renovar el token de autenticación');
    }
  }

  private shouldRefreshToken(token: Token): boolean {
    const now = Math.floor(Date.now() / 1000);
    const bufferTime = config.tokenRefresh.bufferTimeMinutes * 60; // convertir a segundos
    return (token.exp - now) <= bufferTime;
  }
}