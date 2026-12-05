"use client"
import Image from "next/image";
import Lightbox2 from "@/components/common/Lightbox2";

interface DataInterface {
    id: number
    image: string;
}

interface GalleryListProps {
    galleryData: DataInterface[]
}

export default function GalleryGrid({ galleryData }: GalleryListProps) {
    return (
        <>
            <Lightbox2 />
            <div className="gallery_grid">
                {galleryData.map((item, index) => (
                    <a
                        key={item.id}
                        className="gallery_boxx"
                        href={item.image}
                        data-lightbox="event-gallery-page"
                        aria-label={`Open gallery image ${index + 1}`}
                    >
                        <Image
                            src={item.image}
                            alt="Gallery image"
                            width={760}
                            height={600}
                            loading="lazy"
                        />
                    </a>
                ))}
            </div>
        </>
    );
}