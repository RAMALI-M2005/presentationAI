"use client"
import { Button } from "@/components/ui/button";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useSlideStore } from "@/store/useSlideStore";
import { Project } from "@prisma/client";
import { JsonValue } from "@prisma/client/runtime/library";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function RecentOpen({
  recentProjects,
}: {
  recentProjects: Project[];
}) {

    const router = useRouter();
    const setSlides = useSlideStore((state)=>state.setSlides);

    const handleClick = (projectId:string,slides:JsonValue)=>{
        if(!projectId || !slides){
            toast.error("Project not found",{
                description:"Please try again"
            }
            )
            return;
        }

        setSlides(JSON.parse(JSON.stringify(slides)));
        router.push(`/presentation/${projectId}`)
    }


  return  recentProjects.length > 0 && 
   ( <SidebarGroup>
      <SidebarGroupLabel>Recently Opened</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenu>{
            recentProjects.map((item) => {
              return (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    className="hover:bg-primary-80"
                  >
                    <Button
                      variant={"link"}
                       onClick={()=>handleClick(item.id,item.slides)}
                      className="tex-xs items-center justify-start"
                    >
                      <span>{item.title}</span>
                    </Button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })
        }
        </SidebarMenu>
      </SidebarMenu>
    </SidebarGroup>);
}
