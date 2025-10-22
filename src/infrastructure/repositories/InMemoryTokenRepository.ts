import { Token } from '../../domain/entities/Token';
import { TokenRepository } from '../../domain/repositories/TokenRepository';

export class InMemoryTokenRepository implements TokenRepository {
  private token: Token | null = null;

  async save(token: Token): Promise<void> {
    this.token = token;
  }

  async get(): Promise<Token | null> {
    return this.token;
  }

  async delete(): Promise<void> {
    this.token = null;
  }

  isExpired(token: Token): boolean {
    const now = Math.floor(Date.now() / 1000);
    return now >= token.exp;
  }
}