import { LoginPayload } from '../../domain/entities/Token';

export interface LoginRequest {
  login: string;
  password: string;
}

export const mapToLoginPayload = (request: LoginRequest): LoginPayload => ({
  login: request.login,
  password: request.password,
});