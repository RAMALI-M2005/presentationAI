"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Theme } from "@/lib/types";
import { motion, useAnimation ,Variants, Transition } from "framer-motion"
import Image from "next/image";

type Props = {
    title:string,
    description:string,
    content:React.ReactNode,
    variant:'left' | 'main' | 'right',
    theme:Theme
    controls:ReturnType<typeof useAnimation>
}

export default function ThemeCard ({ title, description, content, variant, theme, controls }:Props)  {


    const springTransition: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  delay: 0.1, // you can override delay per variant
};


const variants: Record<'left' | 'right' | 'main', Variants> = {
  left: {
    hidden: { opacity: 0, x: '-55%', y: '-20%', scale: 0.9, rotate: -5 },
    visible: { opacity: 1, x: '-35%', y: '-30%', scale: 0.93, rotate: -10, transition: springTransition },
  },
  main: {
    hidden: { opacity: 0, x: '0%', y: '0%', scale: 0.9, rotate: -10 },
    visible: { opacity: 1, scale: 1, rotate: -5, x: '-10%', y: '-15%', transition: { ...springTransition, delay: 0.1 } },
  },
  right: {
    hidden: { opacity: 0, x: '50%', y: '-20%', scale: 0.9, rotate: 5 },
    visible: { opacity: 1, x: '25%', y: '5%', scale: 0.93, rotate: 10, transition: springTransition },
  },
};



  return (
    <motion.div
    initial="hidden"
    animate="visible"
    variants={variants[variant]}
    className="absolute w-full max-w-2xl scale-80"
    style={{zIndex:variant === "main" ? 10 : 0}}
    >

    <Card className="h-full shadow-2xl backdrop-blur-sm p-0"
    style={{
        backgroundColor:theme.slideBackgroundColor,
        border:`1px solid ${theme.accentColor}`
    }}
    >
        <div className="flex flex-col p-0 md:flex-row">
             <CardContent className="flex-1 p-8 space-y-6">
                <div className="space-y-3">
                    <h2 className="text-3xl font-bold tracking-tight"
                    style={{color:theme.accentColor}}
                    >
                        {title}
                    </h2>
                    <p className="text-lg" style={{color:`${theme.accentColor}90`}}>
                        {description}
                    </p>
                </div>
                {content}
             </CardContent>

             <div className="relative w-full md:w-1/2 h-80 md:h-auto overflow-hidden rounded-r-lg">
                <Image
                src={"/placeholder.png"}
                 alt={"Theme preview image"}
                 fill
                 objectFit="cover"
                 className="transition-transform duration-500 hover:scale-110"
                />
             </div>

        </div>

    </Card>

    </motion.div>
  );
};
