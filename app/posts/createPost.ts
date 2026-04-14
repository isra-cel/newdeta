"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

  export async function createPost(formData: FormData){
const title = formData.get("title") as string
const content = formData.get("content") as string
const badge = formData.get("badge") as string
const image = formData.get("image") as string
const authorId = formData.get("authorId") as string


if (!title || !content || !badge || !image || !authorId)
{
    throw new Error("All fields are required")
}

await prisma.post.create({

data: {
    authorId: Number(authorId),
    title,
    content,
    badge,
    image, 
},
})


revalidatePath("/")
}