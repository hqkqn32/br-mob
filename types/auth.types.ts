export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  birth_date?: string;
  birth_time?: string;
  birth_place?: string;
  gender?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  birth_date?: string;
  birth_time?: string;
  birth_place?: string;
  gender?: string;
  is_profile_complete: boolean;
}