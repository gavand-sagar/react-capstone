export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface AuthTokens {
  accessToken: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name?: string;
}
