import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { User } from "@prisma/client";
import UpperInfoSearchbar from "./upper-info-searchbar";
import ThemeSwitcher from "../mode-toggle";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import NewProjectButton from "./new-project-button";

export default function UpperInfoBar({ user }: { user: User }) {
  return (
    <header
      className="
        sticky top-0 z-10 flex items-center justify-between flex-wrap md:flex-nowrap
        bg-background/80 backdrop-blur-md px-4 py-2
        border-b border-border/50
      "
    >
      {/* Left: Sidebar trigger */}
      <div className="flex items-center justify-between mr-0 md:mr-4 bg-r w-full gap-2">
        <div>
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-5" />
        </div>
        <UpperInfoSearchbar />
      </div>

      {/* Right: Search + Theme Toggle */}
      <div className="flex items-center gap-2 md:gap-4 mt-4 md:mt-0 flex-1 w-full justify-between md:justify-end md:w-fit">
        <ThemeSwitcher className="hidden md:flex" />
        <div className="flex flex-wrap md:flex-nowrap w-full md:w-fit gap-4 items-center justify-between md:justify-end">
          <Button className="bg-primary-80 rounded-lg hover:bg-background-80 text-primary font-semibold cursor-not-allowed">
            <Upload />
            Import
          </Button>
          <NewProjectButton user={user} />
        </div>
      </div>
    </header>
  );
}
