"use client";

import { Brain } from "lucide-react";
import * as React from "react";

import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import type { UserSessionProps } from "@/types/user-session";
import Link from "next/link";
import { NavDocuments } from "./nav-documents";
import { NavMain } from "./nav-main";
import { NavSecondary } from "./nav-secondary";
import { NavUser } from "./nav-user";
import type { DocumentRouteProps } from "./routes/documents-routes";
import type { MainRouteProps } from "./routes/main-routes";
import type { SecondaryRouteProps } from "./routes/secondary-routes";

interface AppSidebarProps extends React.ComponentPropsWithoutRef<typeof Sidebar> {
	user: UserSessionProps;
	documents: DocumentRouteProps[];
	items: MainRouteProps[];
	secondaries: SecondaryRouteProps[];
}

export function AppSidebar({ user, documents, items, secondaries, ...props }: AppSidebarProps) {
	return (
		<Sidebar collapsible="offcanvas" {...props}>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!p-1.5">
							<Link href="#">
								<Brain className="h-5 w-5" />
								<span className="text-base font-semibold">DrJuris AI</span>
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent>
				<NavMain items={items} />
				<NavDocuments items={documents} />
				<NavSecondary items={secondaries} className="mt-auto" />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={user} />
			</SidebarFooter>
		</Sidebar>
	);
}
