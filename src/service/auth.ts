import { http } from "@/lib/axios";
import { LoginRequest, LoginResponse } from "@/types/auth";

class AuthService {
	private readonly TOKEN_KEY = "access_token";
	private readonly USER_KEY = "user_data";

	async login(credentials: LoginRequest): Promise<LoginResponse> {
		const {
			data: { access_token, user },
		} = await http.post<LoginResponse>("/auth/login", credentials);

		// Armazenar token e dados do usuário no localStorage
		if (typeof window !== "undefined") {
			localStorage.setItem(this.TOKEN_KEY, access_token);
			localStorage.setItem(this.USER_KEY, JSON.stringify(user));
		}

		// Configurar token no cabeçalho padrão do axios
		http.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;

		return { access_token, user };
	}

	logout(): void {
		if (typeof window !== "undefined") {
			localStorage.removeItem(this.TOKEN_KEY);
			localStorage.removeItem(this.USER_KEY);
		}

		// Remover token do cabeçalho padrão
		delete http.defaults.headers.common["Authorization"];
	}

	getToken(): string | null {
		if (typeof window === "undefined") return null;
		return localStorage.getItem(this.TOKEN_KEY);
	}

	getUser(): any | null {
		if (typeof window === "undefined") return null;
		const userData = localStorage.getItem(this.USER_KEY);
		return userData ? JSON.parse(userData) : null;
	}

	isAuthenticated(): boolean {
		return !!this.getToken();
	}

	// Inicializar token no axios se existir
	initializeAuth(): void {
		const token = this.getToken();
		if (token) {
			http.defaults.headers.common["Authorization"] = `Bearer ${token}`;
		}
	}
}

export const authService = new AuthService();
