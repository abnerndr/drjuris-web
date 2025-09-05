"use client";
import { UserSessionProps } from "@/types/user-session";
import React from "react";
import DashboardSidebar from "../sidebar/dashboard-sidebar";

export default function DashboardLayout({ children, user }: { children: React.ReactNode; user: UserSessionProps }) {
	return <DashboardSidebar user={user}>{children}</DashboardSidebar>;
}
