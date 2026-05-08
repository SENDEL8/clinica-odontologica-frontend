import { Role } from '../rbac/roles';

export interface User {
  id: string;
  nombre: string;
  email: string;
  role: Role;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
