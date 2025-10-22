export abstract class DomainError extends Error {
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class AuthenticationError extends DomainError {
  readonly code = 'AUTHENTICATION_ERROR';

  constructor(message: string = 'Error de autenticación') {
    super(message);
  }
}

export class ValidationError extends DomainError {
  readonly code = 'VALIDATION_ERROR';

  constructor(message: string = 'Error de validación') {
    super(message);
  }
}

export class ExternalApiError extends DomainError {
  readonly code = 'EXTERNAL_API_ERROR';

  constructor(message: string = 'Error en la API externa') {
    super(message);
  }
}

export class NotFoundError extends DomainError {
  readonly code = 'NOT_FOUND_ERROR';

  constructor(message: string = 'Recurso no encontrado') {
    super(message);
  }
}