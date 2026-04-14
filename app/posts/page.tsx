import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import prisma from "@/lib/prisma";
import { createPost } from "./createPost";
import { deletePost } from "./deletePost";
import { editPost } from "./editPost";



export default async function posts(){
  const posts = await prisma.post.findMany()
  console.log(posts)

    return(
        <div>

          <Dialog>
        <DialogTrigger>
            Create Post
         </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
            <form action={createPost}>
          <DialogHeader>
            <DialogTitle>Create a Post</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Author Id</Label>
              <Input type="number" id="authorId" name="authorId"/>
            </Field>
            <Field>
              <Label htmlFor="name-1">Title</Label>
              <Input id="title" name="title" placeholder="Enter a title" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Description</Label>
              <Input id="content" name="content" placeholder="Enter a description" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Badge</Label>
              <Input id="badge" name="badge" placeholder="Enter a badge" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Image Link</Label>
              <Input id="image" name="image" placeholder="Paste the image link here..." />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose>
                Cancel
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
          </form>
        </DialogContent>
    </Dialog>
          
          


            {posts.map((post) => (

                <Card key={post.id} className="relative mx-auto w-full max-w-sm pt-0 m-5">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={post.image}
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover"/>

      <CardHeader>
        <CardAction>
          <Badge variant="outline">{post.badge}</Badge>
        </CardAction>
        <CardTitle>{post.title}</CardTitle>
        <CardDescription>{post.content}</CardDescription>
      </CardHeader>
      <CardFooter className="flex flex-col gap-2">
        
        

       <Dialog>
        <DialogTrigger>
            Edit Post
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
            <form action={editPost}>
          <DialogHeader>
            <DialogTitle>Edit Post</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Id</Label>
              <Input id="id" name="id" defaultValue={post.id} />
            </Field>
            <Field>
              <Label htmlFor="name-1">Author Id</Label>
              <Input id="authorId" name="authorId" defaultValue={post.authorId} />
            </Field>
            <Field>
              <Label htmlFor="name-1">Title</Label>
              <Input id="title" name="title" placeholder="Pedro Duarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Description</Label>
              <Input id="content" name="content" placeholder="@peduarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Badge</Label>
              <Input id="badge" name="badge" placeholder="@peduarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Image Link</Label>
              <Input id="image" name="image" placeholder="@peduarte" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose/>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
          </form>   
        </DialogContent>
    </Dialog>


        <form action={deletePost.bind(null,post.id)} className="w-full">
        <Button className="w-full" variant="destructive">Delete Post</Button>
        </form>
      </CardFooter>
    </Card>
     ))}
        </div>
    )
}