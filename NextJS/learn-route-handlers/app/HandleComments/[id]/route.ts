import { comments } from "@/Comments/data";

export async function GET(request:Request, {params}:{params:Promise<{id:string}>}
)
{
    const {id}=await params;
    const comment=comments.find((comment) =>comment.id === parseInt(id));


    return Response.json(comment);
}

export async function PATCH(request:Request, {params}:{params:Promise<{id:string}>}){
    const body= await request.json();
    const {text}=await body;
    const { id } = await params;
    const ind=comments.findIndex((comment)=> comment.id===parseInt(id));
    comments[ind].text=text;
    return Response.json(comments);
}