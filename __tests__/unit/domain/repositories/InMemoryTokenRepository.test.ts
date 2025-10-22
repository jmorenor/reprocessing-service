import { InMemoryTokenRepository } from '../../../../src/infrastructure/repositories/InMemoryTokenRepository';
import { Token } from '../../../../src/domain/entities/Token';

describe('InMemoryTokenRepository', () => {
  let repository: InMemoryTokenRepository;

  beforeEach(() => {
    repository = new InMemoryTokenRepository();
  });

  describe('save', () => {
    it('should save a token', async () => {
      const token: Token = {
        token: 'test-token',
        iat: 1234567890,
        exp: 1234567900,
        login: 'testuser'
      };

      await repository.save(token);

      const savedToken = await repository.get();
      expect(savedToken).toEqual(token);
    });
  });

  describe('get', () => {
    it('should return null when no token is saved', async () => {
      const token = await repository.get();
      expect(token).toBeNull();
    });

    it('should return the saved token', async () => {
      const token: Token = {
        token: 'test-token',
        iat: 1234567890,
        exp: 1234567900,
        login: 'testuser'
      };

      await repository.save(token);
      const retrievedToken = await repository.get();

      expect(retrievedToken).toEqual(token);
    });
  });

  describe('delete', () => {
    it('should delete the saved token', async () => {
      const token: Token = {
        token: 'test-token',
        iat: 1234567890,
        exp: 1234567900,
        login: 'testuser'
      };

      await repository.save(token);
      await repository.delete();

      const deletedToken = await repository.get();
      expect(deletedToken).toBeNull();
    });
  });

  describe('isExpired', () => {
    it('should return false for non-expired token', () => {
      const futureTime = Math.floor(Date.now() / 1000) + 3600; // 1 hour from now
      const token: Token = {
        token: 'test-token',
        iat: 1234567890,
        exp: futureTime,
        login: 'testuser'
      };

      const isExpired = repository.isExpired(token);
      expect(isExpired).toBe(false);
    });

    it('should return true for expired token', () => {
      const pastTime = Math.floor(Date.now() / 1000) - 3600; // 1 hour ago
      const token: Token = {
        token: 'test-token',
        iat: 1234567890,
        exp: pastTime,
        login: 'testuser'
      };

      const isExpired = repository.isExpired(token);
      expect(isExpired).toBe(true);
    });
  });
});