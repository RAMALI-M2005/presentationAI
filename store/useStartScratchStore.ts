import { OutlineCard } from "@/lib/types";
import {create} from "zustand";
import { devtools, persist } from "zustand/middleware";


type OutlineStore = {
    outlines:OutlineCard[]
    addOutline:(outline:OutlineCard)=>void
    addMultipleOutlines:(outlines:OutlineCard[])=>void
    resetOutlines:()=>void
}


export const useScrachStore = create<OutlineStore>()(
    devtools(
        persist(
            (set)=>({
              outlines:[],
              resetOutlines:()=>{
                set({outlines:[]})
              },
              addOutline:(outline)=>{
                set((state)=>({
                    outlines:[...state.outlines,outline]
                }));
              },
              addMultipleOutlines:(outlines)=>{
                set(()=>({
                    outlines:[...outlines]
                }))
              }

            }),
            {name:"scratch"}
        )
    )
)