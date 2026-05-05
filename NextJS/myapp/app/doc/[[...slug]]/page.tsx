export default async function usingSlugs(
    { params }:
        {
            params: Promise<{ slug: string[] }>;
        }) {
    const { slug } = await params;
    if (slug) {
        console.log("it ran")
        const len = slug.length;
        for (let slugElement = 0; slugElement < len; slugElement++) {
            // <h1>slug[slugElement]</h1>
            console.log(slug[slugElement]);
        }
    }

    return <h1>slug docs</h1>
}
