"use client"

import { generateLayouts } from "@/actions/chatgpt";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Theme } from "@/lib/types";
import { useSlideStore } from "@/store/useSlideStore";
import { Loader2, Wand2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {motion} from "framer-motion"



type Props={
    selectedTheme:Theme,
    themes:Theme[],
    onThemeSelect:(theme:Theme)=>void
}

export default function ThemePicker ({selectedTheme,themes,onThemeSelect}:Readonly<Props>)  {

    const router = useRouter();
    const params = useParams();
    const project = useSlideStore((state)=>state.project);
    const setSlides = useSlideStore((state)=>state.setSlides)
    const currentTheme = useSlideStore((state)=>state.currentTheme)

    const [loading,setLoading] = useState(false);


    const handleGenerateLayout = async()=>{
        setLoading(true);
        if(!selectedTheme){
            toast.error('Error',{
                description:"Please select a theme"
            })
            return;
        }

        if(project?.id === ''){
             toast.error('Error',{
                description:"Please create a project"
            })
            router.push("/create-page");
            return;
        }

     try {

        const res = await generateLayouts(params.presentationId as string,currentTheme.name);

        if(res?.status !==200 || !res?.data){
            throw new Error("Failed to generate layouts");
        }

        toast.success('Success',{
            description:"Layouts generated successfully",
        })

        router.push(`/presentation/${project?.id}`);
        setSlides(res.data);
        
     } catch (error) {
         toast.error('Error',{
                description:"Failed to generate layouts"
            })
            console.error("Error:",error);
     }finally{
        setLoading(false)
     }


    }

  return (
    <div
    className="w-[400px] overflow-hidden sticky top-0 h-screen flex flex-col"
    style={{
        backgroundColor:selectedTheme.sidebarColor || selectedTheme.backgroundColor,
        borderLeft:`1px solid ${selectedTheme.accentColor}20`
    }}
    >
        <div
        className="p-8 space-y-3 shrink-0"
        >
            <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight"
                style={{color:selectedTheme.accentColor}}
                >
                    Pick a theme
                </h2>

                <p className="text-sm" style={{color:`${selectedTheme.accentColor}80`}}>
                    Choose from our curated collection or generate a Custom theme
                </p>
            </div>

    <Button 
    className="w-full h-12 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300"
    style={{
        backgroundColor:selectedTheme.accentColor,
        color:selectedTheme.backgroundColor
    }}
    onClick={handleGenerateLayout}
    >
        {
            loading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ):(
                <Wand2 className="mr-2 h-5 w-5" />
            )
        }

        {
            loading ? 
            (
                <p className="animate-pulse">
                    Generating...
                </p>
            ):(
                "Generate Theme"
            )
        }
    </Button>

        </div>

        <ScrollArea className="grow px-2 py-5">

<div className="flex flex-col items-center justify-center gap-4 min-h-full">
                {
                    themes.map((theme)=>{
                        return(
                            <motion.div key={theme.name}
                            whileHover={{scale:1.02}}
                            whileTap={{scale:0.98}}
                            >
                                <Button onClick={()=>onThemeSelect(theme)}
                                    className="flex flex-col items-center shadow-md justify-start p-6 w-90 h-auto"
                                    style={
                                        {
                                            fontFamily:theme.fontFamily,
                                            color:theme.fontColor,
                                            background:theme.gradientBackground || theme.backgroundColor,
                                        }
                                    }
                                    >
                                        <div className="w-full flex items-center justify-between">
                                            <span className="text-xl font-bold">
                                                {theme.name}
                                            </span>
                                            <div className="w-3 h-3 rounded-full"
                                            style={{
                                                backgroundColor:theme.accentColor
                                            }}
                                            />
                                        </div>
                                        <div className="space-y-1 w-full">
                                            <div className="text-2xl font-bold"
                                            style={{
                                                color:theme.accentColor
                                            }}
                                            >
                                                Title
                                            </div>
                                        </div>
                                    </Button>
                            </motion.div>
                        )
                    })
                }

            </div>

        </ScrollArea>

    </div>
  );
};
