import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";

interface SearchParams{
    search?:string;
    duration?:string;
    school?:string;
    degree?:string;
    specialization?:string;
}

export default async function DynamicInnerPage({ searchParams}:{searchParams:Promise<SearchParams>}){
    const resolvedSearchParams = await searchParams;
    const {data, error} = await apiFetch(`cms/technorazz-about-us`);

    const combinedHtml = Object.values(data?.data?.sections ?? {}).join(''); 

    return(
        <ReactParserDynamic html={combinedHtml} searchParams={resolvedSearchParams} />
    )
}