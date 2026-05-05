export default async function review({
params,
}:{
params:Promise<{reveiwId:string}>}) {

    const reviewId=(await params).reveiwId;
    return <h1>  review for product with id {reviewId}</h1>
}


// export default async function ReviewPage({
//   params,
// }: {
//   params: Promise<{ reviewId: string }>;
// }) {
//   const { reviewId } = await params;

//   // We display the reviewId and label it correctly
//   return <h1>Showing details for Review ID: {reviewId}</h1>;
// }