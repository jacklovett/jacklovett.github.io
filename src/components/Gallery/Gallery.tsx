import { useEffect, useRef, useState } from "react"
import "./Gallery.css"

interface GalleryImage {
    name: string
    path: string
    isDesktopImage?: boolean
}

interface IProps {
    images: GalleryImage[]
    galleryHeight?: number
}

export const Gallery = (props: IProps) => {
    const { images, galleryHeight = 480 } = props

    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [currentImagePosition, setCurrentImagePosition] = useState<number>(0)

    const closeButtonRef = useRef<HTMLButtonElement>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)

    const currentImage = images[currentImagePosition]
    const { name, path, isDesktopImage } = currentImage

    const nextImage = () => {
        setCurrentImagePosition((position) =>
            Math.min(position + 1, images.length - 1)
        )
    }

    const prevImage = () => {
        setCurrentImagePosition((position) => Math.max(position - 1, 0))
    }

    const close = () => {
        setIsOpen(false)
        setCurrentImagePosition(0)
    }

    useEffect(() => {
        if (!isOpen) {
            return
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                close()
            } else if (event.key === "ArrowRight") {
                nextImage()
            } else if (event.key === "ArrowLeft") {
                prevImage()
            }
        }

        document.addEventListener("keydown", handleKeyDown)
        document.body.style.overflow = "hidden"
        closeButtonRef.current?.focus()

        return () => {
            document.removeEventListener("keydown", handleKeyDown)
            document.body.style.overflow = ""
            triggerRef.current?.focus()
        }
    }, [isOpen])

    return (
        <div className="gallery-container">
            <button
                ref={triggerRef}
                className="gallery-trigger"
                aria-label={`Open image gallery: ${name}`}
                onClick={() => setIsOpen(true)}
            >
                <img
                    src={path}
                    alt={name}
                    height={galleryHeight}
                    loading="lazy"
                />
            </button>
            {isOpen && (
                <div
                    className="gallery-overlay"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Image gallery"
                >
                    <button
                        ref={closeButtonRef}
                        className="gallery-button close-button"
                        aria-label="Close gallery"
                        onClick={close}
                    >
                        &#10005;
                    </button>
                    <img
                        src={path}
                        alt={name}
                        className={`gallery-image ${
                            isDesktopImage ? "desktop" : ""
                        }`}
                    />

                    <button
                        className="gallery-button prev-button"
                        aria-label="Previous image"
                        onClick={prevImage}
                        disabled={currentImagePosition === 0}
                    >
                        &#10094;
                    </button>
                    <button
                        className="gallery-button next-button"
                        aria-label="Next image"
                        onClick={nextImage}
                        disabled={currentImagePosition === images.length - 1}
                    >
                        &#10095;
                    </button>
                    <div className="image-indicators" aria-hidden="true">
                        {images.map((_, index) => (
                            <span
                                key={index}
                                className={`indicator ${
                                    index === currentImagePosition
                                        ? "active"
                                        : ""
                                }`}
                            ></span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
