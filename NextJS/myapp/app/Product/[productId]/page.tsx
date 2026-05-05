import { Metadata } from "next";

export default async function productDetails({params,}:{params:Promise<{productId:string}>}){
    const productId=(await params).productId;
    return <h1>Product page corresponding to productId: {productId}</h1>

}
type Props={
params:Promise<{productId:string}>;
}

export async function generateMetadata({params}:Props):Promise<Metadata>{
    const id=(await params).productId;
    return {title:`product ${id}`};
}