export interface LoginForm {
  email: string;
  password: string;
}

export type LoginErrors = Partial<LoginForm>;
