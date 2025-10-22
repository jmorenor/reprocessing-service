import { Token } from '../entities/Token';

export interface TokenRepository {
  save(token: Token): Promise<void>;
  get(): Promise<Token | null>;
  delete(): Promise<void>;
  isExpired(token: Token): boolean;
}