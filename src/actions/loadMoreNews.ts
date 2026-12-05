"use server"

import apiFetch from "@/lib/api"
import { hasNextPage } from "@/lib/pagination"

interface LoadMoreParams {
    page: number
    type?: string
    school?: string
    department?: string
    date?: string
}

export async function loadMoreNews({page, type, school, department, date}:LoadMoreParams){
    const query = new URLSearchParams();
    query.set('page', String(page));
    if (type) query.set('type', type)
    if (school) query.set('school', school)
    if (department) query.set('department', department)
    if (date) query.set('date', date)

    const {data, error} = await apiFetch(`technorazz-news-events?${query.toString()}`)

    if (error) {
        return { data: [], hasMore: false, error: true }
    }

    const newsAndEvents = data?.newsAndEvents

    return{
        data:newsAndEvents?.data ?? [],
        hasMore:hasNextPage(newsAndEvents),
        currentPage: newsAndEvents?.current_page ?? page,
    }
} 