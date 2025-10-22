import { Token, LoginPayload } from '../entities/Token';

export interface AuthService {
  login(payload: LoginPayload): Promise<Token>;
  getValidToken(): Promise<string>;
  refreshTokenIfNeeded(): Promise<void>;
}