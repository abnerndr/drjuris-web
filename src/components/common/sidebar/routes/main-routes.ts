import { LayoutGrid, Sparkles, type LucideIcon } from "lucide-react";

export type MainRouteProps = {
	title: string;
	url: string;
	icon?: LucideIcon;
};

export function handleMainRoute(): MainRouteProps[] {
	return [
		{
			title: "Inicio",
			url: "/dashboard",
			icon: LayoutGrid,
		},
		{
			title: "IA Leitura de Processos",
			url: "/process/reading",
			icon: Sparkles,
		},
	];
}
