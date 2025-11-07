"use client";
import { Button } from "@/components/ui/button";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { SignedIn, UserButton, useUser } from "@clerk/nextjs";
import { User } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NavFooter({ prismaUser }: { prismaUser: User }) {
  const { isLoaded, isSignedIn, user } = useUser();

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  if (!isLoaded || !isSignedIn) {
    return null;
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <div className="flex flex-col gap-y-6 items-start group-data-[collapsible=icon]:hidden">
          {!prismaUser?.subscription && (
            <div className="flex flex-col items-start p-2 pb-3 gap-4 bg-muted rounded-xl">
              <div className="flex flex-col items-start gap-1">
                <p className="text-base font-bold">
                  Get <span className="text_nixon">Creative AI</span>
                </p>
                <span className="text-sm dark:text-foreground/60">
                  Unlock all features including AI and more
                </span>
              </div>
              <div
                className="w-full p-[.1rem] flex jusify-center items-center rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #F55C7A 0%, #F6BC66 100%)",
                }}
              >
                <Button
                  className="w-full bg-muted text-accent-foreground cursor-pointer rounded-full font-bold hover:scale-90"
                  variant="default"
                  size="lg"
                >
                  {loading ? "Upgrading..." : "Upgrade"}
                </Button>
              </div>
            </div>
          )}

          <SignedIn>
            <SidebarMenuButton size={'lg'}
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                <UserButton/>
                <div className="grid flex-1 text-left text-sm leading-tight group-data-[collappsible=icon]:hidden">
                    <span className="truncate font-semibold">{user?.fullName}</span>
                    <span className="truncate text-muted-foreground">{user?.emailAddresses[0].emailAddress}</span>
                </div>
            </SidebarMenuButton>
          </SignedIn>
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
