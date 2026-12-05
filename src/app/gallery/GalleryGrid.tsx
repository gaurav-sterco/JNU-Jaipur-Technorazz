"use client"
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import "./gallery-popup.css";

interface DataInterface {
    id: number
    image: string;
}

interface GalleryListProps {
    galleryData: DataInterface[]
}

export default function GalleryGrid({ galleryData }: GalleryListProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const closePopup = useCallback(() => setActiveIndex(null), []);
    const showPrevious = useCallback(() => {
        setActiveIndex((index) =>
            index === null ? null : (index - 1 + galleryData.length) % galleryData.length
        );
    }, [galleryData.length]);
    const showNext = useCallback(() => {
        setActiveIndex((index) =>
            index === null ? null : (index + 1) % galleryData.length
        );
    }, [galleryData.length]);

    useEffect(() => {
        if (activeIndex === null) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") closePopup();
            if (event.key === "ArrowLeft" && galleryData.length > 1) showPrevious();
            if (event.key === "ArrowRight" && galleryData.length > 1) showNext();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [activeIndex, closePopup, galleryData.length, showNext, showPrevious]);

    return (
        <>
            <div className="gallery_grid">
                {galleryData.map((item, index) => (
                    <a
                        key={item.id}
                        className="gallery_boxx"
                        href={item.image}
                        aria-label={`Open gallery image ${index + 1}`}
                        onClick={(event) => {
                            event.preventDefault();
                            setActiveIndex(index);
                        }}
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

            {activeIndex !== null && galleryData[activeIndex] && (
                <div
                    className="gallery_lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Gallery image viewer"
                    onClick={closePopup}
                >
                    <div className="gallery_lightbox_content" onClick={(event) => event.stopPropagation()}>
                        <button
                            className="gallery_lightbox_close"
                            type="button"
                            aria-label="Close image viewer"
                            onClick={closePopup}
                        >
                            ×
                        </button>

                        {galleryData.length > 1 && (
                            <>
                                <button
                                    className="gallery_lightbox_previous"
                                    type="button"
                                    aria-label="Previous image"
                                    onClick={showPrevious}
                                >
                                    ‹
                                </button>
                                <button
                                    className="gallery_lightbox_next"
                                    type="button"
                                    aria-label="Next image"
                                    onClick={showNext}
                                >
                                    ›
                                </button>
                            </>
                        )}

                        <img
                            className="gallery_lightbox_image"
                            src={galleryData[activeIndex].image}
                            alt="Gallery"
                        />
                        <div className="gallery_lightbox_counter">
                            Image {activeIndex + 1} of {galleryData.length}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}