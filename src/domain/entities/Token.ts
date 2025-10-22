export interface Token {
  token: string;
  iat: number;
  exp: number;
  login: string;
}

export interface LoginPayload {
  login: string;
  password: string;
}