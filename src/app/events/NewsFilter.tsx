"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface Option {
    id: string | number;
    name: string;
    slug: string;
}

interface NewsFilterProps {
    type?: string;
    routeTypeFilter?: boolean;
    schools?: Option[];
    departments?: Option[];
}

export default function NewsFilter({ type, routeTypeFilter = false, schools }:NewsFilterProps) {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const updateType = (value:string)=>{
        const params = new URLSearchParams(searchParams.toString());
        params.delete('page');
        if (!routeTypeFilter) {
            if (value) params.set('school', value);
            else params.delete('school');
            const query = params.toString();
            router.push(`${pathname}${query ? `?${query}` : ''}`);
            return;
        }

        params.delete('school');
        const eventsPath = pathname.split('/type/')[0] || '/events';
        const nextPath = value ? `${eventsPath}/type/${encodeURIComponent(value)}` : eventsPath;
        const query = params.toString();
        router.push(`${nextPath}${query ? `?${query}` : ''}`);
    }

    return (
        <div className="faculty_filter">
            {(routeTypeFilter || schools?.length) && (
                <div className="filter_Bx">
                    <div className="custom_select">
                        <select className="form-select" aria-label="Filter by type" value={routeTypeFilter ? type ?? '' : searchParams.get('school') ?? ''} onChange={(e)=>updateType(e.target.value)}>
                            <option value="">Filter by Type</option>
                            <option value="cultural">Cultural</option>
                            <option value="online">Online</option>
                            <option value="tech">Tech</option>
                        </select>
                    </div>
                </div>
            )}

        </div>
    )
}