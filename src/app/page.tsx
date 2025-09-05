'use client';

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";

export default function Home() {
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
	if (!isAuthenticated) {
		return null;
	}

	return (
		<main className="flex min-h-screen flex-col items-center justify-between p-24">
			<h1 className="text-4xl font-bold">Bem-vindo ao DrJuris IA!</h1>
			<div className="text-center">
				<p className="text-lg mb-4">Olá, {user?.name}!</p>
				<Image src="/next.svg" alt="DrJuris Logo" width={180} height={37} priority />
			</div>
			<p className="mt-6 text-lg text-center">
				Seu assistente jurídico inteligente está pronto para ajudar.
			</p>
		</main>
	);
}
