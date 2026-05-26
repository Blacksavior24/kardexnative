export interface UserAccount {
  id: string;
  email: string;
  passwordHash: string;
  displayName: string;
  createdAt: string;
  onboardingComplete: boolean;
}

export interface Session {
  userId: string;
  email: string;
  displayName: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  displayName: string;
}

export interface LoginDto {
  email: string;
  password: string;
}
