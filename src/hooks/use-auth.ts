"use client";

import { authService } from "@/service/auth";
import { LoginRequest, User } from "@/types/auth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function useAuth() {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [isInitialized, setIsInitialized] = useState(false);

	// Query para verificar se o usuário está autenticado
	const { data: user, isLoading } = useQuery({
		queryKey: ["auth", "user"],
		queryFn: () => {
			const userData = authService.getUser();
			const token = authService.getToken();

			if (!userData || !token) {
				return null;
			}

			return userData as User;
		},
		enabled: isInitialized,
		staleTime: 1000 * 60 * 5, // 5 minutos
	});

	// Mutation para login
	const loginMutation = useMutation({
		mutationFn: (credentials: LoginRequest) => authService.login(credentials),
		onSuccess: (data) => {
			// Atualizar cache do React Query
			queryClient.setQueryData(["auth", "user"], data.user);
			// Redirecionar para dashboard
			router.push("/dashboard");
		},
		onError: (error) => {
			console.error("Erro no login:", error);
			// Aqui você pode adicionar tratamento de erro (toast, etc.)
		},
	});

	// Função de logout
	const logout = () => {
		authService.logout();
		queryClient.setQueryData(["auth", "user"], null);
		queryClient.clear();
		router.push("/login");
	};

	// Inicializar autenticação no lado do cliente
	useEffect(() => {
		if (typeof window !== "undefined") {
			authService.initializeAuth();
			setIsInitialized(true);
		}
	}, []);

	return {
		user,
		isAuthenticated: !!user,
		isLoading: !isInitialized || isLoading,
		login: loginMutation.mutateAsync,
		logout,
		isLoginLoading: loginMutation.isPending,
		loginError: loginMutation.error,
	};
}
