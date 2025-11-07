import { OutlineCard } from "@/lib/types";
import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

type page = "create" | "creative-ai" | "create-scratch";
type prompt = {
  id: string;
  createdAt: string;
  title: string;
  outlines: OutlineCard[] | [];
};

type PromptStore = {
  page: page;
  setPage: (page: page) => void;
  prompts: prompt[] | [];
  addPrompt: (prompt: prompt) => void;
  removePrompt:(promptId:string)=>void
};

export const usePromptStore = create<PromptStore>()(
  devtools(
    persist(
      (set) => ({
        page: "create",
        setPage: (page) => set({ page }),
        prompts:[],
        addPrompt:(prompt)=>{
            set((state)=>({
                prompts:[prompt,...state.prompts],
            }))
        },
        removePrompt:(promptId)=>{
            set((state)=>({
                prompts:state.prompts.filter((prompt)=> prompt.id !== promptId)
            }))
        }
      }),
      { name: "prompts" }
    )
  )
);
