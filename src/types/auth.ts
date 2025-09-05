export interface LoginRequest {
	email: string;
	password: string;
}

export interface LoginResponse {
	access_token: string;
	user: User;
}

export interface User {
	id: string;
	name: string;
	email: string;
	avatar?: string;
}

export interface AuthState {
	user: User | null;
	access_token: string | null;
	isAuthenticated: boolean;
	isLoading: boolean;
}

export interface AuthContextType extends AuthState {
	login: (credentials: LoginRequest) => Promise<void>;
	logout: () => void;
}