"use client"
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { containerVariants, itemVariants } from "@/lib/constants";
import { timeAgo } from "@/lib/helpers";
import { useCreativeAiStore } from "@/store/useCreativeAiStore";
import { usePromptStore } from "@/store/usePromptStore";
import {motion} from "framer-motion"
import { toast } from "sonner";



export default function RecentPrompts ()  {

    const prompts = usePromptStore((state)=>state.prompts)
    const setPage = usePromptStore((state)=>state.setPage);
    const addMiltipleOutlines = useCreativeAiStore((state)=>state.addMultipleOutlines);
    const setCurrentAiPrompt = useCreativeAiStore((state)=>state.setCurrentAiPrompt)

    const handleEdit = (id:string)=>{
        const prompt = prompts.find((prompt)=> prompt.id === id);

        if(prompt){
            setPage('creative-ai');
            addMiltipleOutlines(prompt?.outlines);
            setCurrentAiPrompt(prompt?.title);
        }else {
            toast.error('Error',{
                description:"Prompt not found"
            })
        }
    }

  return (
    <motion.div
    variants={containerVariants}
    className="space-y4 mt-20! mb-20"
    >
        <motion.h2
        variants={itemVariants}
        className="text-2xl mb-4 font-semibold tex-center"
        >
            Your Recent Prompts
        </motion.h2>

        <motion.div 
        variants={containerVariants}
        className="space-y-2 w-full lg:max-w-[80%] mx-auto"
        >
            {prompts.map((prompt)=>{
                return(
                    <motion.div key={prompt.id} variants={itemVariants}>
                        <Card className="p-4 flex flex-row items-center justify-between hover:bg-accent/50 transition-colors duration-300">
                            <div className="max-w-[70%">
                                <h3 className="font-semibold text-xl line-clamp-1">
                                    {prompt?.title}
                                </h3>
                                <p className="font-semibold text-sm text-muted-foreground">
                                    {timeAgo(prompt.createdAt)}
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-sm text_nixon">Creative AI</span>
                                <Button 
                                variant={"default"}
                                size={'sm'}
                                className="rounded-xl bg-primary-20 dark:hover:bg-gray-700 hover:bg-gray-200 text-primary"
                                onClick={()=>handleEdit(prompt?.id)}
                                >
                                    Edit
                                </Button>
                            </div>
                        </Card>
                    </motion.div>
                )
            })}
        </motion.div>
    </motion.div>
  );
};
