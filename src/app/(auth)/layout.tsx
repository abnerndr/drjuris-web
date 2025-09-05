'use client';

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
	const { isAuthenticated, isLoading } = useAuth();
	const router = useRouter();

	useEffect(() => {
		// Se o usuário estiver autenticado, redirecionar para o dashboard
		if (!isLoading && isAuthenticated) {
			router.push("/dashboard");
		}
	}, [isAuthenticated, isLoading, router]);

	// Mostrar loading enquanto verifica autenticação
	if (isLoading) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
					<p className="mt-2 text-sm text-muted-foreground">Carregando...</p>
				</div>
			</div>
		);
	}

	// Se não estiver autenticado, mostrar o conteúdo de autenticação
	if (!isAuthenticated) {
		return <>{children}</>;
	}

	// Se estiver autenticado, não mostrar nada (redirecionamento acontecerá)
	return null;
}
