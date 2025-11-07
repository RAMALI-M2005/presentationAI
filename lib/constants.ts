export const data = {
  user: {
    name: "Shadcn",
    email: "m@example.com",
    avatar: "/favicon.ico",
  },
  navMain: [
    {
      title: "Home",
      url: "/dashboard",
      icon: "",
    },
    {
      title: "Templates",
      url: "/templates",
      icon: "",
    },
    {
      title: "Trash",
      url: "/trash",
      icon: "",
    },
    {
      title: "Settings",
      url: "/settings",
      icon: "",
    },
  ],
};

export const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

import { Variants } from "framer-motion";
import { Theme } from "./types";

export const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring", // make sure this is exactly "spring"
      stiffness: 300,
      damping: 25,
    },
  },
};

export const themes: Theme[] = [
  {
    name: "Default",
    fontFamily: "'Inter', sans-serif",
    fontColor: "#000",
    backgroundColor: "#f0f0f0",
    slideBackgroundColor: "#fffffff",
    accentColor: "#3B82F6",
    navbarColor: "#fff",
    sidebarColor: "#f0f0f0",
    type: "light",
  },
  {
    name: "Dark Elegance",
    fontFamily: "'Playfair Display',serif",
    fontColor: "#ffffff",
    backgroundColor: "#1a1a1a",
    slideBackgroundColor: "#2c2c2c",
    accentColor: "#ffd700",
    gradientBackground: "linear-gradient(135deg,#2c2c2c 0%,#1a1a1a 100%)",
    navbarColor: "#2c2c2c",
    sidebarColor: "#1a1a1a",
    type: "dark",
  },{
    name: "Coral Sunset",
    fontFamily: "'Raleway',sans-serif",
    fontColor: "#33272a",
    backgroundColor: "#feeafa",
    slideBackgroundColor: "#ffffff",
    accentColor: "#ff9a8b",
    gradientBackground: "linear-gradient(135deg,#feeafa 0%,#ff9a8b 100%)",
    navbarColor: "#feeafa",
    sidebarColor: "#fff0f5",
    type: "light",
  }
];



export const CreatePageCard = [
  {
    title:"Use a",
    highlightedText:"Template",
    description:"Write a promt and leave everything else for us to handle",
    type:"template",
  },  {
    title:"Gnenerate with",
    highlightedText:"Creative AI",
    description:"Write a promt and leave everything else for us to handle",
    type:"creative-ai",
    highlight:true
  },  {
    title:"Start from",
    highlightedText:"Scratch",
    description:"Write a promt and leave everything else for us to handle",
    type:"create-scratch",
  }
]