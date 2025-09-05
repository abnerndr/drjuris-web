'use client';

import DashboardSidebarLayout from "@/components/common/layout";
import { useAuth } from "@/hooks/use-auth";
import { UserSessionProps } from "@/types/user-session";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
	const { isAuthenticated, isLoading, user } = useAuth();
	const router = useRouter();

	useEffect(() => {
		// Se não estiver autenticado, redirecionar para login
		if (!isLoading && !isAuthenticated) {
			router.push("/login");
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

	// Se não estiver autenticado, não mostrar nada (redirecionamento acontecerá)
	if (!isAuthenticated || !user) {
		return null;
	}

	const userSession: UserSessionProps = {
		name: user.name,
		email: user.email,
		avatar: user.avatar ?? "",
	};

	return <DashboardSidebarLayout user={userSession}>{children}</DashboardSidebarLayout>;
}
