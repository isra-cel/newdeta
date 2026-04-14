"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function editPost(formData: FormData){

    const id = Number(formData.get("id"))
    const authorId = Number(formData.get("authorId"))
    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const badge = formData.get("badge") as string
    const image = formData.get("image") as string

    if(!authorId || !title || !content || !badge || !image){
        throw new Error("All fields are requierd")
    }


    await prisma.post.update({
    
     where: {id},
     data: {
        authorId: Number(authorId),
        title,
        content,
        badge,
        image, 
     }


    })

    revalidatePath("/")
}