
"use server"

import { OutlineCard } from "@/lib/types";
import { onAuthenticateUser } from "./user";
import { client } from "@/lib/prisma";

export const getAllProjects = async () => {
  try {
    const chechUser = await onAuthenticateUser();
    if (chechUser.status !== 200 || !chechUser)
      return { status: 403, error: "User Not Authenticated" };

    const projects = await client.project.findMany({
      where: {
        userId: chechUser?.user?.id,
        isDeleted: false,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    if (projects.length === 0)
      return { status: 404, error: "No Projects Found" };

    return { status: 200, projects };
  } catch (error) {
    console.log("Error authenticating user:", error);
    return { status: 500, error: "Internal Server Error" };
  }
};


export const getRecentProjects = async()=>{
    try {
         const chechUser = await onAuthenticateUser();
    if (chechUser.status !== 200 || !chechUser)
      return { status: 403, error: "User Not Authenticated" };

    const projects = await client.project.findMany({
        where:{
            userId:chechUser?.user?.id,
        },
        orderBy:{
            updatedAt:"desc"
        },
        take:5
    });

    if(projects.length === 0)    return { status: 404, error: "No recent projects available" };

    return {status:200,data:projects}

    } catch (error) {
            console.log("Error authenticating user:", error);
    return { status: 500, error: "Internal Server Error" };
    }
}

export const recoverProject = async (projectId:string)=>{
  try {

             const chechUser = await onAuthenticateUser();
    if (chechUser.status !== 200 || !chechUser)
      return { status: 403, error: "User Not Authenticated" };

    const updateProject = await client.project.update({
      where:{
        id:projectId
      },
      data:{
        isDeleted:false
      }
    });

    if(!updateProject){
      return { status: 500, error: "Failed to recover project" };
    }
    

    return {status:200,data:updateProject};

  } catch (error) {
                console.log("Error authenticating user:", error);
    return { status: 500, error: "Internal Server Error" };
  }
}

export const deleteProject  = async (projectId:string)=>{
try {

             const chechUser = await onAuthenticateUser();
    if (chechUser.status !== 200 || !chechUser)
      return { status: 403, error: "User Not Authenticated" };

    const deleteProject = await client.project.update({
      where:{
        id:projectId
      },
      data:{
        isDeleted:true
      }
    });

    if(!deleteProject){
      return { status: 500, error: "Failed to delete project" };
    }
    

    return {status:200,data:deleteProject};

  } catch (error) {
                console.log("Error authenticating user:", error);
    return { status: 500, error: "Internal Server Error" };
  }
}
export const createProject = async (title: string, outlines: OutlineCard[]) => {
  try {
    if (!title || !outlines || outlines.length === 0) {
      return { status: 400, error: 'Title and outlines are required.' };
    }

    const allOutlines = outlines.map((outline) => outline.title);

    const checkUser = await onAuthenticateUser();

    if (checkUser?.status !== 200 || !checkUser.user?.id) {
      return { status: 403, error: 'User not authenticated' };
    }

    const project = await client.project.create({
      data: {
        title,
        outlines: allOutlines,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: checkUser.user.id, // ✅ guaranteed to be a string
      },
    });

    if(!project) return {status:500,error:"Failed to create project"};

    return { status: 200, data: project };

  } catch (error: any) {
    console.error('Error creating project:', error);
    return { status: 500, error: error.message };
  }
};


export const getProjectById = async (projectId:string)=>{
  try {
    const checkUser = await onAuthenticateUser();

    if (checkUser?.status !== 200 || !checkUser.user?.id) {
      return { status: 403, error: 'User not authenticated' };
    }


    const project = await client.project.findFirst({
      where:{
        id:projectId
      }
    })

    if(!project) return {status:404,error:"Project not found"};

    return {status :200,data:project}

  } catch (error) {
        console.error('Project not found:', error);
    return { status: 500, error: "Internal server error" };
  }
}