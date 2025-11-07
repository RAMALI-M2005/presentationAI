"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Loader2, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePromptStore } from "@/store/usePromptStore";
import { useCreativeAiStore } from "@/store/useCreativeAiStore";
import CardList from "../Common/card-list";
import RecentPrompts from "./recent-prompts";
import { toast } from "sonner";
import { generateCreativePrompt } from "@/actions/chatgpt";
import { OutlineCard } from "@/lib/types";
import { v4 } from "uuid";
import { createProject } from "@/actions/project";
import { useSlideStore } from "@/store/useSlideStore";

export default function CreateAI() {
  const router = useRouter();
  const setPage = usePromptStore((state) => state.setPage);
  const currentAiPromt = useCreativeAiStore((state) => state.currentAiPrompt);
  const setCurrentAiPromt = useCreativeAiStore(
    (state) => state.setCurrentAiPrompt
  );
  const outlines = useCreativeAiStore((state) => state.outlines);
  const resetOutlines = useCreativeAiStore((state)=>state.resetOutlines);
  const addOutline = useCreativeAiStore((state)=>state.addOutline)
  const addMultipleOutlines = useCreativeAiStore((state)=>state.addMultipleOutlines)
  const prompts = usePromptStore((state)=>state.prompts);
  const addPrompts = usePromptStore((state)=>state.addPrompt);
  const setProject = useSlideStore((state)=>state.setProject);

  const [numOfCards, setNumOfCards] = useState(0);
  const [editingCard,setEditingCard] = useState<string | null>(null);
  const [isGenerating,setIsGenerating] = useState(false);
  const [selectedCard,setSelectedCard] = useState<string | null>(null);
  const [editText,setEditText] = useState('')


  const onBack = () => setPage("create");

  const  resetCards = ()=>{
    setEditingCard(null)
    setSelectedCard(null)
    setEditText("")

    setCurrentAiPromt('');
    resetOutlines();
  }

  const generateOutline = async()=>{
    if(currentAiPromt === ""){
      toast.error("Error",{
        description:"Please enter a prompt to generate an outline."
      })
      return;
    }

    setIsGenerating(true)
    const res = await generateCreativePrompt(currentAiPromt);

    if(res.status === 200 && res?.data?.outlines){
      const cardsData :OutlineCard[] = [];
      
      res.data?.outlines.map((outline:string,ind:number)=>{
        const newCard = {
          id:v4(),
          title:outline,
          order:ind + 1
        }
        cardsData.push(newCard);
      })

      addMultipleOutlines(cardsData);

      setNumOfCards(cardsData.length)

      toast.success('Success',{
        description:"Outlines generated successfully"
      })
      
    }else{
      toast.success('Error',{
        description:"Failed to generate Outlines.Please try again."
      })
    }
    setIsGenerating(false);
  }


  const handleGenerate = async()=>{
    setIsGenerating(true)
    if(outlines.length === 0){
      toast.error('Error',{
        description:"Please add at least one card to generate slides"
      })
      return;
    }

    try {
      
      const res = await createProject(currentAiPromt,outlines.slice(0,numOfCards));

      if(res.status !== 200 || !res.data){
        throw new Error("Unable to create project");
      }

      router.push(`/presentation/${res.data.id}/select-theme`);
      setProject(res.data);
      addPrompts({
        id:v4(),
        title:currentAiPromt || outlines?.[0]?.title,
        outlines:outlines,
        createdAt:new Date().toISOString()
      })
      toast.success("Success",{
        description:"Project created successfully."
      })
      setCurrentAiPromt('')
      resetOutlines()
    } catch (error) {
      console.log("error",error)
            toast.success('Error',{
        description:"Failed to create project."
      })
      
    }finally{
      setIsGenerating(false)
    }
  }

  useEffect(()=>{
    setNumOfCards(outlines.length)
  },[outlines.length])


  return (
    <motion.div
      variants={containerVariants}
      className="space-y-6 min-w-full max-w-4xl px-4 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
    >
      <Button onClick={onBack} variant="outline" className="mb-4">
        <ChevronLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      <motion.div variants={itemVariants} className="text-center space-y-2">
        <h1 className="text-4xl font-bold">
          Generate with <span className="text_nixon">Creative AI</span>
        </h1>
        <p className="text-accent-foreground/50">
          What would you like to create today?
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="rounded-xl">
        <div className="relative w-full bg-muted/30 border border-border rounded-xl">
          {/* Prompt Input */}
          <Input
            placeholder="Enter your creative prompt..."
            className="text-base sm:text-lg h-15 border-none focus-visible:ring-0 shadow-none bg-background/80 w-full pr-30 md:pr-44"
            value={currentAiPromt || ""}
            onChange={(e) => setCurrentAiPromt(e.target.value)}
            required
          />

          {/* Card Selector (floats on top-right) */}
          <div className="absolute top-3 flex gap-2 right-4">
            <Select
              value={String(numOfCards)}
              onValueChange={(value) => setNumOfCards(Number.parseInt(value))}
            >
              <SelectTrigger className="w-25 md:w-36 font-semibold shadow-sm bg-background/90 border-border text-sm h-9">
                <SelectValue placeholder="Cards count" />
              </SelectTrigger>
              <SelectContent>
                {outlines.length === 0 ? (
                  <SelectItem value="0" className="font-semibold">
                    No cards
                  </SelectItem>
                ) : (
                  Array.from({ length: outlines.length }, (_, idx) => idx + 1).map(
                    (num) => (
                      <SelectItem
                        key={num}
                        value={num.toString()}
                        className="font-semibold"
                      >
                        {num} {num === 1 ? "Card" : "Cards"}
                      </SelectItem>
                    )
                  )
                )}
              </SelectContent>
            </Select>
            <Button 
            variant={"destructive"}
            onClick={resetCards}
            size={"icon"}
            aria-label="Reset cards"
            >
              <RotateCcw className="h-4 w-4"/>
            </Button>
          </div>
        </div>
      </motion.div>
      <div className="w-full flex justify-center items-center">
              <Button
              className="font-medium text-lg flex gap-2 items-center"
              onClick={generateOutline}
              disabled={isGenerating}
              >
                {isGenerating ? (
                  <><Loader2 className="animate-spin mr-2"/> Generating...</>
                ):
                ('Generate Outline')
                }
              </Button>
      </div>

      <CardList 
      outlines={outlines}
      addOutline={addOutline}
      addMultipleOutlines={addMultipleOutlines}
      editingCard={editingCard}
      selectedCard={selectedCard}
      editText={editText}
      onEditChange={setEditText}
      onCardSelect={setSelectedCard}
      setEditText={setEditText}
      setEditingCard={setEditingCard}
      setSelectedCard={setSelectedCard}
      onCardDoubleClick={(id,title)=>{
        setEditingCard(id);
        setEditText(title);
      }}
      />

      {outlines.length  > 0 && (
        <Button
        className="w-full"
        onClick={handleGenerate}
        disabled={isGenerating}
        > 
          {isGenerating ? (
            <>
            <Loader2 className="animate-spin mr-2" />
            ...Generating
            </>
          ): "Generate"
          }
        </Button>
      )}

      {prompts?.length > 0  && <RecentPrompts/>}

    </motion.div>
  );
}
