import { authService } from "@/service/auth";
import { User } from "@/types/auth";

// Função para verificar autenticação no servidor
export async function auth(): Promise<{ user: User } | null> {
	// No servidor, não temos acesso ao localStorage
	// Esta função será usada principalmente para compatibilidade
	// A autenticação real será gerenciada pelo hook useAuth no cliente
	return null;
}

// Funções de compatibilidade (não serão mais usadas)
export async function signIn() {
	throw new Error("Use o hook useAuth para fazer login");
}

export async function signOut() {
	throw new Error("Use o hook useAuth para fazer logout");
}

// Exportações para compatibilidade
export const handlers = {
	GET: () => new Response("Not implemented", { status: 501 }),
	POST: () => new Response("Not implemented", { status: 501 }),
};

// Função utilitária para verificar se está no cliente
export function isClient(): boolean {
	return typeof window !== "undefined";
}

// Função para obter usuário no cliente
export function getClientUser(): User | null {
	if (!isClient()) return null;
	return authService.getUser();
}

// Função para verificar se está autenticado no cliente
export function isClientAuthenticated(): boolean {
	if (!isClient()) return false;
	return authService.isAuthenticated();
}
