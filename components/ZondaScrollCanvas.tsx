"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
    fileNamePrefix?: string;
}

export default function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
    fileNamePrefix = "frame-",
}: ZondaScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [currentFrame, setCurrentFrame] = useState(0);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        const loadImages = async () => {
            for (let i = 0; i < totalFrames; i++) {
                const img = new Image();
                const frameIndex = String(i + 1).padStart(3, "0");
                img.src = `${imageFolderPath}/${fileNamePrefix}${frameIndex}.jpg`;

                await new Promise((resolve) => {
                    img.onload = () => {
                        loadedCount++;
                        if (loadedCount === totalFrames) {
                            setImagesLoaded(true);
                        }
                        resolve(null);
                    };
                    img.onerror = () => resolve(null); // Continue even if one fails
                });
                loadedImages[i] = img;
            }
            setImages(loadedImages);
        };

        loadImages();
    }, [totalFrames, imageFolderPath]);

    // Handle Resize & Drawing
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        const dpr = window.devicePixelRatio || 1;

        // Set canvas dimensions
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        // Scale context for retina
        ctx.scale(dpr, dpr);

        // Calculate aspect ratio fit (cover/landscape view request)
        const scale = Math.max(
            window.innerWidth / img.naturalWidth,
            window.innerHeight / img.naturalHeight
        );

        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        const x = (window.innerWidth - w) / 2;
        const y = (window.innerHeight - h) / 2;

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.drawImage(img, x, y, w, h);
    };

    // Sync with scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!imagesLoaded) return;

        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );

        if (frameIndex !== currentFrame) {
            setCurrentFrame(frameIndex);
            requestAnimationFrame(() => renderFrame(frameIndex));
        }
    });

    // Initial render when loaded
    useEffect(() => {
        if (imagesLoaded) {
            renderFrame(0);
        }
    }, [imagesLoaded]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (imagesLoaded) renderFrame(currentFrame);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [imagesLoaded, currentFrame]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full object-contain pointer-events-none z-0"
            style={{
                width: "100vw",
                height: "100vh",
                opacity: imagesLoaded ? 1 : 0,
                transition: "opacity 0.5s ease-in-out"
            }}
        />
    );
}
