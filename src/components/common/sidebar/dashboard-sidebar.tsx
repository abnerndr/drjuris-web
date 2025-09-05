"use client";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { UserSessionProps } from "@/types/user-session";
import { AppSidebar } from "./app-sidebar";
import { handleDocumentRoute } from "./routes/documents-routes";
import { handleMainRoute } from "./routes/main-routes";
import { handleSecondaryRoute } from "./routes/secondary-routes";
import { SiteHeader } from "./site-header";

interface DashboardSidebarProps {
	children: React.ReactNode;
	user: UserSessionProps;
	sidebarTitle?: string;
}

export default function DashboardSidebar({ children, user, sidebarTitle }: DashboardSidebarProps) {
	const newUser: UserSessionProps = {
		name: user?.name,
		email: user?.email,
		avatar: user?.avatar,
	};
	return (
		<SidebarProvider>
			<AppSidebar user={newUser} documents={handleDocumentRoute()} items={handleMainRoute()} secondaries={handleSecondaryRoute()} />
			<SidebarInset>
				<SiteHeader title={sidebarTitle ?? "Dashboard"} />
				<div className="flex flex-1 flex-col">
					<div className="@container/main flex flex-1 flex-col gap-2">{children}</div>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
