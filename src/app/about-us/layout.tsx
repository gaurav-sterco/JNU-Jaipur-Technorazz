import InnerHead from "@/components/header/InnerHead/InnerHead";
import apiFetch from "@/lib/api";
import ComingSoon from "@/components/common/comingSoon/ComingSoon";
import '@/styles/inner.css'
import { notFound } from "next/navigation";

export default async function InnerPageLayout({ children }:Readonly< { children: React.ReactNode }>) {
    const {data, error} = await apiFetch(`cms/technorazz-about-us`);

    if(error || !data.status) notFound();

    const headData = data?.data

    return (
        <main className="site_main">
            <InnerHead headData={headData} />
            {data.data.sections.length == 0 ? <ComingSoon /> : children}
        </main>
    )
}