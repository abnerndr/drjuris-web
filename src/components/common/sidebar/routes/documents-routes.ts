import { Asterisk, type LucideIcon } from "lucide-react";

export type DocumentRouteProps = {
	name: string;
	url: string;
	icon: LucideIcon;
};

export function handleDocumentRoute(): DocumentRouteProps[] {
	return [
		{
			name: "Processo Trabalhista (434234)",
			url: "#",
			icon: Asterisk,
		},
	];
}
