"use client";

import { getProjectById } from "@/actions/project";
import { themes } from "@/lib/constants";
import { useSlideStore } from "@/store/useSlideStore";
import { Loader2 } from "lucide-react";
import { useTheme } from "next-themes";
import { redirect, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {DndProvider} from "react-dnd";

export default function Page() {
  const setSlides = useSlideStore((state) => state.setSlides);
  const setProject = useSlideStore((state) => state.setProject);
  const currentTheme = useSlideStore((state) => state.currentTheme);
  const setCurrentTheme = useSlideStore((state) => state.setCurrentTheme);

  const params = useParams();
  const {setTheme} = useTheme();
  const [isLoading,setIsLoading] = useState(true);

  useEffect(()=>{
    (async()=>{
        try {
            const res = await getProjectById(params.presentationId as string);

            if(res?.status !== 200 || !res.data){
                toast.error('Error',{
                    description:"Unable to fetch project"
                })
                redirect("/dashboard");
            }

            const findTheme = themes.find((theme)=>theme.name === res.data.themeName);

            setCurrentTheme(findTheme || themes[0]);

            setTheme(findTheme?.type === "dark" ? 'dark' : 'light');
            setProject(res.data);
            setSlides(JSON.parse(JSON.stringify(res.data.slides)))

        } catch (error) {
            toast.error("Error",{
                description:"An unexepted error occurred",
            })
            console.error("error:",error);
            
        }finally{
            setIsLoading(false)
        }
    })()
  },[])

  if(isLoading) {
     return <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  }

  return <DndProvider>

  </DndProvider>;
}
