import { getRecentProjects } from "@/actions/project";
import { onAuthenticateUser } from "@/actions/user";
import AppSidebar from "@/components/global/AppSidebar";
import UpperInfoBar from "@/components/global/upper-info-bar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { redirect } from "next/navigation";
import React from "react";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const recentProjects = await getRecentProjects();
  const checkUser = await onAuthenticateUser();

  if (!checkUser.user) redirect("/sign-in");

  return (
    <SidebarProvider>
      <AppSidebar user={checkUser.user} recentProjects={recentProjects.data || []} />
      <SidebarInset>
        {/* Fixed header */}
        <UpperInfoBar user={checkUser.user} />

        {/* Main content area */}
        <main className="px-0 md:p-6 mt-1 overflow-y-auto">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
