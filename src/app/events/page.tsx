import apiFetch from "@/lib/api";
import { getSlug } from "@/lib/getSlug";
import FeaturedNews from "@/components/news/FeaturedNews";
import NewsList from "./NewsList";
import HappeningsWrapper from "../(common)/(inner)/(happenings)/HappeningsWrapper";
import NewsFilter from "./NewsFilter";
import InnerHead from "@/components/header/InnerHead/InnerHead";
import { notFound } from "next/navigation";
import Header from "@/components/header/Header";
import { hasNextPage, type PaginationMetadata } from "@/lib/pagination";
import '@/styles/inner.css'
import '@/styles/home.css'

interface DataInterface {
  name: string;
  date: string;
  id: number;
  image: string;
  slug: string;
}

interface FeaturedNewsInterface {
  name: string;
  date: string;
  image: string;
  video?: string;
  featured: string;
  display_order?: string;
  schools?: string[] | null;
  departments?: string[] | null;
  slug: string;
  id: number;
}

interface NewsResponseInterface {
  newsAndEvents: {
    data: DataInterface[];
  } & PaginationMetadata;
  featuredNewsAndEvents: FeaturedNewsInterface[];
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  params?: Promise<{ type?: string }>;
}

export default async function NewsEventsPage({ searchParams, params }: PageProps) {
  const { error: cmsError } = await apiFetch(`cms/news-events`);

  if (cmsError) notFound();

  const routeParams = params ? await params : {};
  const search = await searchParams;
  const type = typeof routeParams.type === "string" ? routeParams.type : undefined;
  const school = typeof search.school === "string" ? search.school : undefined;
  const department =
    typeof search.department === "string" ? search.department : undefined;
  const date = typeof search.date === "string" ? search.date : undefined;

  const query = new URLSearchParams();
  if (type) query.set("type", type);
  if (school) query.set("school", school);
  if (department) query.set("department", department);
  if (date) query.set("date", date);

  const { data, error } = await apiFetch(
    `technorazz-news-events${query.toString() ? `?${query.toString()}` : ""}`,
  );

  if (error) {
    throw new Error("Failed to load news and events");
  }

  const slug = await getSlug(0);
  const newsAndEvents = (data as NewsResponseInterface)?.newsAndEvents;
  const featuredNews =
    (data as NewsResponseInterface)?.featuredNewsAndEvents ?? [];

  const headData = {
    tab_title:"Events"
  };

  return (
    <>
    <Header />
      <main className="site_main">
        <InnerHead headData={headData} />

        <HappeningsWrapper
          filters={
            <NewsFilter type={type} routeTypeFilter />
          }
        >
          {featuredNews.length > 0 && (
            <FeaturedNews data={featuredNews} slug={slug} />
          )}

          {newsAndEvents?.data?.length === 0 ? (
            <div className="news_empty_state">
              <p>
                No news or events found
                {school || department || date
                  ? " for the selected filters."
                  : "."}
              </p>
            </div>
          ) : (
            <NewsList
              key={`${type ?? ""}-${school ?? ""}-${department ?? ""}-${date ?? ""}`}
              initialData={newsAndEvents?.data ?? []}
              slug={slug}
              filters={{ type, school, department, date }}
              hasMoreInitially={hasNextPage(newsAndEvents)}
            />
          )}
        </HappeningsWrapper>
      </main>
    </>
  );
}
