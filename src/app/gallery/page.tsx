import NoData from "@/components/ui/NoData";
import apiFetch from "@/lib/api";
import GalleryGrid from "./GalleryGrid";
import InnerHead from "@/components/header/InnerHead/InnerHead";
import Link from "next/link";
import "@/styles/inner.css";
import "@/styles/home.css";
import HappeningsWrapper from "../(common)/(inner)/(happenings)/HappeningsWrapper";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

interface GalleryDataInterface {
  image: string;
  slug: string;
  id: number;
}

interface GalleryResponseInterface {
  status: boolean;
  data: {
    data: GalleryDataInterface[];
    current_page: number;
    last_page: number;
  };
}

export default async function GalleryPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const requestedPage = typeof params.page === "string" ? Number(params.page) : 1;
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const { data, error } = await apiFetch(`technorazz-gallery?page=${page}`);

  if (error) {
    throw new Error("Failed to load Galleries");
  }

  const galleryResponse = data as GalleryResponseInterface | null;
  const galleryPage = galleryResponse?.data;
  const galleryData = galleryPage?.data ?? [];
  const currentPage = galleryPage?.current_page ?? page;
  const lastPage = galleryPage?.last_page ?? 1;

  const headData = {
    tab_title: "Gallery",
  };

  return (
    <main className="site_main">
      <InnerHead headData={headData} />

      <HappeningsWrapper>
        {galleryData.length === 0 ? (
          <NoData />
        ) : (
          <GalleryGrid key={currentPage} galleryData={galleryData} />
        )}

        {lastPage > 1 && (
          <nav className="gallery_pagination" aria-label="Gallery pages">
            {currentPage > 1 && (
              <Link href={`/gallery?page=${currentPage - 1}`} rel="prev">
                Previous
              </Link>
            )}
            {Array.from({ length: lastPage }, (_, index) => index + 1).map(
              (pageNumber) => (
                <Link
                  key={pageNumber}
                  href={`/gallery?page=${pageNumber}`}
                  aria-current={pageNumber === currentPage ? "page" : undefined}
                >
                  {pageNumber}
                </Link>
              ),
            )}
            {currentPage < lastPage && (
              <Link href={`/gallery?page=${currentPage + 1}`} rel="next">
                Next
              </Link>
            )}
          </nav>
        )}
      </HappeningsWrapper>
    </main>
  );
}
